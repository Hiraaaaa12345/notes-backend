import express from "express";

import {
  getNotes,
  addNote,
  deleteNote,
} from "../controllers/noteController.js";

const router = express.Router();

router.route("/").get(getNotes).post(addNote);

router.route("/:id").delete(deleteNote);

export default router;