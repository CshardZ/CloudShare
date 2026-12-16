import express from "express";


const app = express();

app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "cloudshare-api" });
});


export default app;