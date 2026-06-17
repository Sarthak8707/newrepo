import express from "express";
import { addBookController, getAllBooksController, getAllIssuedBooksController, getIssuedBooksofStudentController, issueNewBookController, returnBookController } from "../controllers/books.controller.js";

const router = express.Router();


// Get all books route

router.get("/", getAllBooksController);

// Add a book

router.post("/", addBookController);

// Get all issued books

router.get("/issued", getAllIssuedBooksController);

// Issue a book

router.post("/issued", issueNewBookController);

// Return a book 

router.delete("/issued", returnBookController);

// get issued books of student

router.get("/issued/:studentName", getIssuedBooksofStudentController);


export {router as booksRouter}