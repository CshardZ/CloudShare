import { Router } from "express";
import multer from "multer";
import { uploadSingleFile } from "../controllers/files.controller.js";


const upload = multer({
  storage: multer.memoryStorage(),
});

const router = Router();

router.post("/upload", upload.single("uploaded_file"), uploadSingleFile);
// router.get("/download/:fileId")
// router.get("/list/:roomId")

export default router;