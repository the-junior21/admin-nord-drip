import mongoose from "mongoose";

let isConnected = false;

export default async function dbConnect() {
  if (isConnected) return;

  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is not defined");
  }

  const conn = await mongoose.connect(process.env.MONGODB_URI, {
    dbName: "shop",
  });

  isConnected = conn.connections[0].readyState === 1;
  console.log("MongoDB connected");
}
