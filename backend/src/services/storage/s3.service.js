import { PutObjectCommand } from "@aws-sdk/client-s3"
import { s3Client, S3_BUCKET } from "./s3.client.js"


export async function putObject({ key, body, contentType, contentLength, bucket = S3_BUCKET }) {
  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: key,
    Body: body,
    ContentType: contentType,
    ContentLength: contentLength,
  });

  return s3Client.send(command);
}