import express from "express";
import cors from "cors";
import demoRoutes from "./routes/files.routes.js"
import { db } from "./database/client.js";


const app = express();

app.use(express.json()); // Request parser middleware
app.use(cors()); // cors middleware

// Health check routes
app.get("/api-health", (req, res) => {
  res.status(200).json({ status: "ok", service: "cloudshare-api" });
})

app.get("/db-health", async (req, res) => {
  try {
    await db.execute("SELECT 1");
    res.status(200).json({ status: "ok", service: "cloudshare-db" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ status: "error", service: "cloudshare-db" });
  }
});


// API endpoint routes
app.use("/api/files", demoRoutes);


export default app;