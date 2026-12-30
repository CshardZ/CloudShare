import { Router } from "express";
import multer from "multer";
import { uploadFiles, listFiles } from "../controllers/files.controller.js";


const upload = multer({
  storage: multer.memoryStorage(),
});

const router = Router();

router.post("/", upload.single("uploaded_file"), uploadFiles);
router.get("/", listFiles);

export default router;