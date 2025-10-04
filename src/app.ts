import express from "express";
import pool from "@/db/pool";
import contactRoutes from "@routes/contact.routes";
import { errorHandler } from "./middlewares/error.middleware";
import authRoutes from "@routes/auth.routes";

const app = express();

app.get("/health", async (_req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.status(200).json({ status: "ok", dbTime: result.rows[0].now });
    console.log("✅Database connection successful");
  } catch (error) {
    console.error("DB connection error: ", error);
    res.status(500).json({ status: "error", message: "DB connection failed" });
    console.log("❌Database connection failed");
  }
});

app.get("/", (req, res) => {
  res.status(200).json({
    message: "API is live",
    status: "ok",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

app.use(express.json());
app.use("/api", authRoutes);
app.use("/api", contactRoutes);
app.use(errorHandler);
export default app;
