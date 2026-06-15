import { Teacher } from "../models/teacher.model.js";

// Create Teacher
export const createTeacher = async (req, res) => {
    const { first_name, last_name, email, department } = req.body;

    try {
        const existingTeacher = await Teacher.findOne({ email });

        if (existingTeacher) {
            return res.status(400).json({
                success: false,
                message: "Teacher already exists"
            });
        }

        const teacher = new Teacher({
            first_name,
            last_name,
            email,
            department
        });

        await teacher.save();

        res.status(201).json({
            success: true,
            message: "Teacher created successfully",
            data: teacher
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error creating teacher"
        });
    }
};

// Get All Teachers
export const getAllTeachers = async (req, res) => {
    try {
        const teachers = await Teacher.find();

        if (teachers.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No teachers available"
            });
        }

        res.status(200).json({
            success: true,
            total: teachers.length,
            data: teachers
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching teachers"
        });
    }
};

// Delete Teacher
export const deleteTeacher = async (req, res) => {
    try {
        const { id } = req.params;

        const teacher = await Teacher.findByIdAndDelete(id);

        if (!teacher) {
            return res.status(404).json({
                success: false,
                message: "Teacher not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Teacher deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error deleting teacher"
        });
    }
};

