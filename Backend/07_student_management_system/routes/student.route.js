import express from "express";

import studentController from "../controller/student.controller.js";

const router = express.Router();

router.post("/register", studentController.registerStudent);

router.post("/add", studentController.add);

router.get("/studentList", studentController.allStudents);

router.get("/:id", studentController.getStudentByID);

export default router;
