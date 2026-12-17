function demoFileUpload(req, res) {
  if (!req.file) {
    return res.status(400).json({
      status: "error",
      message: "No file received",
    });
  }

  return res.json({
    message: "File arrived and uploaded complete",
    status: "success",
    file: {
      originalName: req.file.originalname,
      savedAs: req.file.filename,
      size: req.file.size,
      path: req.file.path,
    },
  });
}

export {
    demoFileUpload,
}