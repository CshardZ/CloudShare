import "dotenv/config";
import { S3Client } from "@aws-sdk/client-s3";


export const S3_BUCKET = process.env.S3_BUCKET;

export const s3Client = new S3Client({
  region: process.env.S3_DEFAULT_REGION,
  endpoint: process.env.S3_ENDPOINT_URL, // floci-aws s3 endpoint
  forcePathStyle: true, // use Bucket path-style endpoint(rather Bucket virtual hosted-style endpoint)
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY_ID, // Who and where
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY, // signature to prove the accessKeyId - kind of similar to JWT
  },
});