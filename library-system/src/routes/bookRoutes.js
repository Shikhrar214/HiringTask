import express from "express";
import auth from "../middleware/auth.js";
import role from "../middleware/role.js";
import {
  getBooks,
  getBook,
  addBook,
  updateBook
} from "../controllers/bookController.js";

const router = express.Router();

router.get("/books", getBooks);
router.get("/books/:id", getBook);
router.post("/books", auth, role("admin"), addBook);
router.put("/books/:id", auth, role("admin"), updateBook);

export default router;
