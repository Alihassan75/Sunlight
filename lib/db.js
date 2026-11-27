import mongoose from "mongoose";

const uri = process.env.MONGODB_URI;

const cached = global.mongoose || {
  conn: null,
  promise: null,
};

global.mongoose = cached;

export async function connectDB() {
  if (!uri) {
    throw new Error("MONGODB_URI is missing in .env");
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
    });
  }

  try {
    cached.conn = await cached.promise;
    return cached.conn;
  } catch (error) {
    cached.promise = null;
    throw error;
  }
}