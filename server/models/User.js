import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 50 },
    email: {
      type: String,
      required: true,
      trim: true,
      unique: true,
      lowercase: true,
      maxlength: 50,
    },
    password: { type: String, required: true, minlength: 8 },
  },
  { timestamps: true },
);

export const User = mongoose.model("User", userSchema);
