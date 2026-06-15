import mongoose from "mongoose";

import dotenv from "dotenv";

dotenv.config();

export const connectDB = async () => {
        await mongoose.connect(process.env.STR)
        .then(()=>console.log("connected to the datebase successfully") )
        .catch((err) => {
    console.error("DB connection error:", err.message);
    process.exit(1);
  });
};
