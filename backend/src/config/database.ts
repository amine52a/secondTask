import mongoose from "mongoose";

export const connectDB = async () => {
  const MONGO_URI = process.env.MONGODB_URI;

  if (!MONGO_URI) {
    console.error("❌ No MongoDB URI found in environment variables");
    process.exit(1);
  }

  console.log("📡 Connecting to MongoDB:", MONGO_URI);

  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ MongoDB connected successfully");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error);
    setTimeout(connectDB, 5000); // retry after 5 seconds
  }
};
