import express from "express";

import studentController from "../controller/student.controller.js";

const router = express.Router();

router.post("/register", studentController.registerStudent);

router.post("/add", studentController.add);

router.get("/studentList", studentController.allStudents);

router.delete("/deleteAll", studentController.deleteAll);

router.patch("/update/:id", studentController.updateManually);

router.get("/:id", studentController.getStudentByID);

router.delete("/:id", studentController.deleteStudentById);

router.patch("/:id", studentController.updateStudent);

export default router;
