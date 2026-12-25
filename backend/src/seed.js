import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { connectDatabase } from "./db.js";
import User from "./models/User.js";

try {
  await connectDatabase();
  const email = (process.env.ADMIN_EMAIL || "admin@wu.edu.et").trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!password || password.length < 12) throw new Error("Set ADMIN_PASSWORD to a strong password of at least 12 characters before seeding.");
  const existing = await User.findOne({ email });
  if (!existing) {
    await User.create({ fullName: process.env.ADMIN_FULL_NAME || "Wollo University Administrator", email, passwordHash: await bcrypt.hash(password, 12), role: "admin", status: "approved", mustChangePassword: false });
    console.log("Initial administrator created:", email);
  } else {
    if (existing.role !== "admin" || existing.status !== "approved") { existing.role = "admin"; existing.status = "approved"; existing.mustChangePassword = false; await existing.save(); }
    console.log("Administrator already exists:", email);
  }
} catch (error) {
  console.error("Admin seed failed:", error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
