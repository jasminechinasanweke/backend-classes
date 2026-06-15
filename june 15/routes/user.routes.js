import express from "express";
import { addUser, getAll, deleteUser } from "../controllers/user.controller.js";
import {
    createTeacher,
    getAllTeachers,
    deleteTeacher,
} from "../controllers/teacher.controller.js";
import {
    createCourse,
    getAllCourses,
    deleteCourse,
} from "../controllers/course.controller.js";

const router = express.Router();

// User routes
router.post("/add-user", addUser);
router.get("/all", getAll);
router.delete("/delete/:id", deleteUser);

// Teacher routes
router.post("/teachers/create-teacher", createTeacher);
router.get("/teachers/all", getAllTeachers);
router.delete("/teachers/delete/:id", deleteTeacher);

// Course routes
router.post("/courses/create-course", createCourse);
router.get("/courses/all", getAllCourses);
router.delete("/courses/delete/:id", deleteCourse);

export default router;