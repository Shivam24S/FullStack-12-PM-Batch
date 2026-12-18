import mongoose from "mongoose";

async function connectDB() {
  try {
    const connect = await mongoose.connect("mongodb://127.0.0.1:27017/sms12pm");

    console.log("db connected");

    return connect;
  } catch (error) {
    console.error("db connection failed:", error.message);
    throw error;
  }
}

export default connectDB;
