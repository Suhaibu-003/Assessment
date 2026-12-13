const mongoose = require("mongoose");

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error("MONGO_URI is required");
  }

  try {
    await mongoose.connect(mongoUri);
    console.log("MongoDB Connected Successfully");
  } catch {
    console.error("MongoDB Connection Failed");
    throw new Error("Database connection failed");
  }
};

module.exports = connectDB;
