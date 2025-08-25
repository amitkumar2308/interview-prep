const express = require("express");
const { createNote, getNotes, updateNote, deleteNote } = require("../controllers/noteController");
const { protect } = require("../middleware/auth");
const multer = require("multer");

const router = express.Router();

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/notesFiles/"),
  filename: (req, file, cb) => cb(null, Date.now() + "_" + file.originalname)
});
const upload = multer({ storage });

router.post("/", protect, upload.single("file"), createNote);
router.get("/", protect, getNotes);
router.put("/:id", protect, upload.single("file"), updateNote);
router.delete("/:id", protect, deleteNote);

module.exports = router;
