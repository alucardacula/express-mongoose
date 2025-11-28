import express from "express";
import bookController from "../controllers/bookController.js";

const router = express.Router();

//ADD BOOK
router.post("/", bookController.addBook);

//GET ALL BOOK
router.get("/", bookController.getAllBooks);

//GET BOOK
router.get("/:id", bookController.getBook);

//  UPDATE BOOK
router.put("/:id", bookController.updateBook);

// DELETE BOOK
router.delete("/:id", bookController.deleteBook);

export default router;
