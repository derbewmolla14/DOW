import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true, trim: true, minlength: 2 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  passwordHash: { type: String, required: true, select: false },
  role: { type: String, enum: ["admin", "trainee"], default: "trainee" },
  status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
  mustChangePassword: { type: Boolean, default: true }
}, { timestamps: true });

userSchema.set("toJSON", { transform(_doc, ret) { delete ret.passwordHash; delete ret.__v; return ret; } });
export default mongoose.models.User || mongoose.model("User", userSchema);
