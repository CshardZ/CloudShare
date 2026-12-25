import { Router } from "express";
import multer from "multer";
import { demoS3Upload } from "../controllers/demo.controller.js";


const upload = multer({
  storage: multer.memoryStorage(),
});

const router = Router();

router.post("/s3-upload", upload.single("uploaded_file"), demoS3Upload);


export default router;