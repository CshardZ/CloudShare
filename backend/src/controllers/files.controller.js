import {
  HeadBucketCommand,
  CreateBucketCommand,
  PutObjectCommand,
  ListObjectsV2Command,
} from "@aws-sdk/client-s3";
import { s3 } from "../services/storage/client.js";

async function uploadFiles(req, res) {
  console.log("[S3] Upload request received");

  if (!req.file) {
    return res.status(400).json({ message: "No file received" });
  }

  const bucket = process.env.S3_BUCKET;

  console.log("[S3] Bucket:", bucket);
  console.log("[S3] Checking bucket...");

  // Check or create bucket
  try {
    await s3.send(new HeadBucketCommand({ Bucket: bucket }));
  } catch (err) {
    if (err.$metadata?.httpStatusCode === 404) {
      await s3.send(new CreateBucketCommand({ Bucket: bucket }));
    } else throw err;
  }

  console.log("[S3] Bucket exists!");
  console.log("[S3] Uploading:", req.file.originalname);

  await s3.send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: req.file.originalname, // will overwrite existing object key
      Body: req.file.buffer,
      ContentType: req.file.mimetype,
    })
  );

  console.log("[S3] Upload successful!");

  return res.json({
    status: "success",
    message: "file uploaded to s3 storage bucket successfully",
  });
}

async function listFiles(req, res) {
  const bucket = process.env.S3_BUCKET;

  try {
    const response = await s3.send(
      new ListObjectsV2Command({
        Bucket: bucket,
      })
    );

    const files = (response.Contents || []).map((item) => ({
      object_key: item.Key,
      size_bytes: item.Size,
      last_modified: item.LastModified, 
    })); // array of file objects

    return res.json({ files });
  } catch (err) {
    if (err.$metadata?.httpStatusCode === 404) {
      return res.json({ files: [] });
    }
    console.error("[S3] List failed:", err);
    return res.status(500).json({ message: "Failed to list files from S3" });
  }
}

export { uploadFiles, listFiles };