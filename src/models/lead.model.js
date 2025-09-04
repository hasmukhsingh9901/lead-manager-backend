import mongoose from "mongoose";

const leadSchema = new mongoose.Schema(
  {
    firstName: { type: String, trim: true, maxlength: 100 },
    lastName: { type: String, trim: true, maxlength: 100 },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      index: true,
      match: /[^\s@]+@[^\s@]+\.[^\s@]+/,
      maxlength: 254,
    },
    phone: {
      type: String,
      trim: true,
      match: /^[0-9+\-()\s]{6,20}$/,
      maxlength: 20,
    },
    company: { type: String, trim: true, maxlength: 200 },
    source: { type: String, trim: true, maxlength: 100 },
    notes: { type: String, trim: true, maxlength: 2000 },
    createdAt: { type: Date, default: Date.now, immutable: true },
    // status: { type: String, trim: true, maxlength: 50 },
  },
  { timestamps: true, versionKey: false, collection: "leads" }
);

const Lead = mongoose.model("Lead", leadSchema);
export default Lead;
