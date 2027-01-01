import { Router } from "express";
import multer from "multer";
import { uploadFiles, listFiles } from "../controllers/files.controller.js";


const upload = multer({
  storage: multer.memoryStorage(),
});

const router = Router();

router.post("/:roomId", upload.single("uploaded_file"), uploadFiles);
router.get("/:roomId", listFiles);

export default router;