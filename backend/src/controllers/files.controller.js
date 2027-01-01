import {
  HeadBucketCommand,
  CreateBucketCommand,
  PutObjectCommand,
  ListObjectsV2Command,
} from "@aws-sdk/client-s3"
import { eq } from "drizzle-orm"

import { s3 } from "../services/storage/client.js"
import { db } from "../database/client.js"
import { tables } from "../database/schema.js"

import path from "node:path"


function buildRoomObjectKey(roomId, fileId, originalName) {
  const ext = path.extname(originalName).toLowerCase()
  return `room/${roomId}/${fileId}${ext}`
}

async function uploadFiles(req, res) {
  const roomId = req.params.roomId;
  const bucket = process.env.S3_BUCKET;
  const fileId = crypto.randomUUID();
  const objectKey = buildRoomObjectKey(roomId, fileId, req.file.originalname);

  // Check bucket
  try {
    await s3.send(new HeadBucketCommand({ Bucket: bucket }));
  } catch (err) {
    if (err.$metadata?.httpStatusCode === 404) {
      await s3.send(new CreateBucketCommand({ Bucket: bucket }));
    } else {
      throw err;
    }
  }

  // Upload to S3
  await s3.send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: objectKey,
      Body: req.file.buffer,
      ContentType: req.file.mimetype,
    })
  );

  // Insert file record into database
const [uploadedFile] = await db
  .insert(tables.file)
  .values({
    fileId,
    roomId,
    filename: req.file.originalname,
    bucketName: bucket,
    objectKey,
    fileSize: req.file.size,
    mimeType: req.file.mimetype,
  })
  .returning({
    fileId: tables.file.fileId,
    roomId: tables.file.roomId,
    filename: tables.file.filename,
    objectKey: tables.file.objectKey,
    fileSize: tables.file.fileSize,
    mimeType: tables.file.mimeType,
    createdAt: tables.file.createdAt,
  });

  return res.status(201).json({
    status: "success",
    message: "File uploaded successfully",
    file: {
      id: uploadedFile.fileId,
      room_id: uploadedFile.roomId,
      object_key: uploadedFile.objectKey,
      original_name: uploadedFile.filename,
      size_bytes: uploadedFile.fileSize,
      mime_type: uploadedFile.mimeType,
      created_at: uploadedFile.createdAt,
    },
  });
}

async function listFiles(req, res) {
  const bucket = process.env.S3_BUCKET;
  const roomId = req.params.roomId ?? req.query.roomId;
  const prefix = `room/${roomId}/`;

  try {
    // const response = await s3.send( This is to get actual objectKey of file from s3 storage
    //   new ListObjectsV2Command({
    //     Bucket: bucket,
    //     Prefix: prefix,
    //   })
    // );

    // const files = (response.Contents || []).map((item) => ({
    //   object_key: item.Key,
    //   size_bytes: item.Size,
    //   last_modified: item.LastModified,
    // }));
    const files = await db
      .select({
        filename: tables.file.filename,
        size: tables.file.fileSize,
        createdAt: tables.file.createdAt,
      })
      .from(tables.file)
      .where(eq(tables.file.roomId, roomId));

    return res.status(200).json({
      status: "success",
      files,
    });
  } catch (err) {
    if (err.$metadata?.httpStatusCode === 404) {
      return res.json({ files: [] });
    }
    console.error("[S3] List failed:", err);
    return res.status(500).json({ message: "Failed to list files from S3" });
  }
}

export { uploadFiles, listFiles };