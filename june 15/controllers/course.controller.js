import { Course } from "../models/course.model.js";

// Create Course
export const createCourse = async (req, res) => {
    const { course_name, course_code, course_unit, semester } = req.body;

    try {
        const existingCourse = await Course.findOne({ course_code });

        if (existingCourse) {
            return res.status(400).json({
                success: false,
                message: "Course already exists"
            });
        }

        const course = new Course({
            course_name,
            course_code,
            course_unit,
            semester
        });

        await course.save();

        res.status(201).json({
            success: true,
            message: "Course created successfully",
            data: course
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get All Courses
export const getAllCourses = async (req, res) => {
    try {
        const courses = await Course.find();

        if (courses.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No courses available"
            });
        }

        res.status(200).json({
            success: true,
            total: courses.length,
            data: courses
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching courses"
        });
    }
};

// Delete Course
export const deleteCourse = async (req, res) => {
    try {
        const { id } = req.params;

        const course = await Course.findByIdAndDelete(id);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Course deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error deleting course"
        });
    }
};