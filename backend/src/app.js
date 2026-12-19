import express from "express";
import cors from "cors";
import demoRoutes from "./routes/demo.routes.js"
import connectionPool from "./db/pool.js";

const app = express();

app.use(express.json()); // Request parser middleware
app.use(cors()); // cors middleware


// Health check routes
app.get("/api-health", (req, res) => {
  res.status(200).json({ status: "ok", service: "cloudshare-api" });
})

app.get("/db-health", async (req, res) => {
  try {
    await connectionPool.query("SELECT 1");
    res.status(200).json({ status: "ok", service: "cloudshare-db" });
  } catch (err) {
    res.status(500).json({ status: "error", service: "cloudshare-db" });
    console.log(err)
  }
});


// API endpoint routes
app.use("/api/demo", demoRoutes);


export default app;