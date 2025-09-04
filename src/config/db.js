import mongoose from "mongoose";
import { MONGO_URI } from "./env.js";

export const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI, {
      autoIndex: true,
    });
    console.log("Database connected");
  } catch (error) {
    console.log("Error in DB connection", error.message);
    process.exit(1);
  }
};
