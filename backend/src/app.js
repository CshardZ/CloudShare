import express from "express"
import cors from "cors"
import fileRoutes from "./routes/files.routes.js"
import roomRoutes from "./routes/room.routes.js"
import { db } from "./database/client.js"


const app = express();

app.use(express.json()) // Request parser middleware
app.use(cors()) // cors middleware

// Health check routes
app.get("/api-health", (req, res) => {
  res.status(200).json({ status: "ok", service: "cloudshare-api" })
})

app.get("/db-health", async (req, res) => {
    await db.execute("SELECT 1");
    res.status(200).json({ status: "ok", service: "cloudshare-db" })
});


// API endpoint routes
app.use("/api/files", fileRoutes)
app.use("/api/rooms", roomRoutes)


export default app