import express from "express";
import { getAllStudentsController, addStudentController } from "../controllers/students.controller.js";

const router = express.Router();

//get all students
router.get("/", getAllStudentsController);


// add a student

router.post("/", addStudentController);


export {router as studentsRouter}