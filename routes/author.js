import express from "express";
import authorController from "../controllers/authorController.js";

const router = express.Router();

//ADD AUTHOR
router.post("/", authorController.addAuthor);

//GET ALL AUTHORS
router.get("/", authorController.getAllAuthors);

//GET AUTHOR
router.get("/:id", authorController.getAuthor);

//UPDATE AUTHOR
router.put("/:id", authorController.updateAuthor);

//DELETE AUTHOR
router.delete("/:id", authorController.deleteAuthor);

export default router;
