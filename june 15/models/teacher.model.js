import mongoose from "mongoose";

const teacherSchema = new mongoose.Schema({
    first_name: String,
    last_name: String,
    email: String,
    password: String,
    age: Number,
    gender: String,
});

export const Teacher = mongoose.model("Teacher", teacherSchema);