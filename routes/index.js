import express from "express";

const router = express.Router();

let students = [
    {
        id: 1,
        name: "John Doe",
        age: 20,
        course: "Computer Science",
    },
];

router.get("/", (req, res) => {
    res.render("home");
});

router.get("/login", (req, res) => {
    res.render("login");
});

router.get("/dashboard", (req, res) => {
    res.render("dashboard", {
        students,
    });
});

router.get("/new-student", (req, res) => {
    res.render("newStudent");
});

router.post("/students/add", (req, res) => {

    const student = {
        id: students.length + 1,
        name: req.body.name,
        age: req.body.age,
        course: req.body.course,
    };

    students.push(student);

    res.redirect("/dashboard");
});

router.post("/delete/:id", (req, res) => {

    const id = Number(req.params.id);

    students = students.filter(student => student.id !== id);

    res.redirect("/dashboard");
});

router.get("/exit", (req, res) => {

    res.redirect("/");

});

export default router;