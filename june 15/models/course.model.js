import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    course_name: {
      type: String,
      required: true,
    },

    course_code: {
      type: String,
      required: true,
      unique: true,
    },

    course_unit: {
      type: Number,
      required: true,
    },

    semester: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export const Course = mongoose.model("Course", courseSchema);