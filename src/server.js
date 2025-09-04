import dotenv from "dotenv";
import http from "http";
import createApp from "./app.js";
import { PORT } from "./config/env.js";
import { connectDB } from "./config/db.js";
import logger from "./utils/logger.js";

dotenv.config();



const app = createApp();
const server = http.createServer(app);

connectDB();
server.listen(PORT, () => {
  logger.info(`Server running on ${PORT}`);
});

process.on("unhandledRejection", (reason) => {
  logger.error("Unhandled Rejection", reason);
});

process.on("uncaughtException", (err) => {
  logger.error("Uncaught Exception", err);
  process.exit(1);
});


