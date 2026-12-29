import mongoose from "mongoose";

mongoose.set("sanitizeFilter", true);

export async function connectDB() {
  await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
  console.log(`Connected to MongoDB database "${mongoose.connection.name}"`);
}


