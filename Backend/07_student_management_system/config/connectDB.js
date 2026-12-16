import mongoose from "mongoose";

async function connectDB() {
  try {
    const connect = await mongoose.connect("mongodb://127.0.0.1:27017/sms12pm");

    console.log("db connected");

    return connect;
  } catch (error) {
    console.log(error);
  }
}

export default connectDB;
