import express from "express";
import cors from "cors";
import demoRoutes from "./routes/demo.routes.js"


const app = express();

app.use(express.json()); // Request parser middleware
app.use(cors()); // cors middleware

// API Routes
app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "cloudshare-api" });
});

app.use("/api/demo", demoRoutes);


export default app;