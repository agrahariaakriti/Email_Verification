import { log } from "console";
import mongoose from "mongoose";
const DBname = "Email_Verify_DB";
export const connectDB = async () => {
  try {
    const connection = await mongoose.connect(
      `${process.env.mongoose_URI}/${DBname}`,
    );
    log("Database connected successfully", connection.connection.host);
  } catch (error) {
    log("Database connection failed", error);
  }
};
