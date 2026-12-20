import connectionPool from "../db/pool.js";


async function demoFileUpload(req, res) {
  if (!req.file) {
    return res.status(400).json({
      status: "error",
      message: "No file received",
    });
  }

  const { originalname, filename, path: localPath, size, mimetype } = req.file;

  try {
    const { rows } = await connectionPool.query(
      `INSERT INTO files (
         original_name,
         stored_name,
         local_path,
         size_bytes,
         mime_type
       )
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, original_name, stored_name, local_path, size_bytes, mime_type, created_at`,
      [originalname, filename, localPath, size, mimetype]
    );

    return res.status(201).json({
      status: "success",
      message: "File arrived, uploaded, and metadata saved",
      file: rows[0],
    });
  } catch (err) {
    console.error("Failed to insert file metadata:", err);
    return res.status(500).json({
      status: "error",
      message: "Failed to save file metadata",
    });
  }
}

export { demoFileUpload };