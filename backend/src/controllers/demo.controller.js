import { HeadBucketCommand, CreateBucketCommand, PutObjectCommand } from "@aws-sdk/client-s3"
import { s3Client } from "../services/storage/s3.client.js"


async function demoS3Upload(req, res) {
  console.log("[S3] Upload request received");

  if (!req.file) {
    return res.status(400).json({ message: "No file received" });
  }

  const bucket = process.env.S3_BUCKET;

  console.log("[S3] Bucket:", bucket);
  console.log("[S3] Checking bucket...");

  // Check or create bucket
  try {
    await s3Client.send(new HeadBucketCommand({ Bucket: bucket }));
  } catch (err) {
    if (err.$metadata?.httpStatusCode === 404) {
      await s3Client.send(new CreateBucketCommand({ Bucket: bucket }));
    } else throw err;
  }

  console.log("[S3] Bucket exists!");
  console.log("[S3] Uploading:", req.file.originalname);

  await s3Client.send(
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
    message: "file uploaded to s3 storage bucket successfully"
  });
}



export {
  demoS3Upload,
};
