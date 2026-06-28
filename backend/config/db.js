const mongoose = require("mongoose");

const connectDB = async () => {
  const rawUri = process.env.MONGO_URI || "";
  const MONGO_URI = rawUri.trim();

  if (!MONGO_URI) {
    console.error("❌ Missing required environment variable: MONGO_URI");
    process.exit(1);
  }

  try {
    mongoose.set("strictQuery", false);

    const conn = await mongoose.connect(MONGO_URI, {
      tls: true,
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      connectTimeoutMS: 10000,
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error("========== DATABASE ERROR ==========");
    console.error("Name:", error.name);
    console.error("Message:", error.message);
    if (error.code) {
      console.error("Code:", error.code);
    }
    if (error.cause) {
      console.error("Cause:", error.cause);
    }
    if (process.env.NODE_ENV === "development") {
      console.error(error.stack);
    }
    process.exit(1);
  }
};

module.exports = connectDB;