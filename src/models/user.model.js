import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true, maxlength: 120, required: true },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      unique: true,
      required: true,
      match: /[^\s@]+@[^\s@]+\.[^\s@]+/,
    },
    passwordHash: { type: String, required: true },
    role: {
      type: String,
      enum: ["admin", "manager", "agent"],
      default: "agent",
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true, versionKey: false, collection: "users" }
);

const User = mongoose.model("User", userSchema);
export default User;
