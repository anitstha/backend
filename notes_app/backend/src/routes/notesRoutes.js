import express from "express";
import { createNote, deleteNote, getAllNotes, updateNote } from "../controllers/notesController.js";

const router = express.Router();

router.get("/", getAllNotes);
router.get("/", createNote);
router.get("/:id", updateNote);
router.get("/:id", deleteNote);

export default router;