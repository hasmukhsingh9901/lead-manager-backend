import express from "express";
import cors from "cors";
import morgan from "morgan";
import errorHandler, { notFoundHandler } from "./middlewares/errorHandler.js";
import apiRoutes from "./routes/index.js";
import { connectDB } from "./config/db.js";

export default function createApp() {
  const app = express();
  // Global middlewares
  app.use(
    cors({
      origin: ["http://localhost:5173"],
      credentials: true,
    })
  );
  app.use(express.json());
  app.use(morgan("dev"));

  // API routes
  app.use("/api", apiRoutes);

  // Health check
  app.get("/health", (_req, res) => {
    res.status(200).json({ status: "ok" });
  });

  // 404 and error handlers
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}


