const express = require("express");
const { registerUser, loginUser, uploadProfilePic } = require("../controllers/authController");
const { protect } = require("../middleware/auth");
const multer = require("multer");

const router = express.Router();

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/profilePics/"),
  filename: (req, file, cb) => cb(null, Date.now() + "_" + file.originalname)
});
const upload = multer({ storage });

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/profile-pic", protect, upload.single("profilePic"), uploadProfilePic);

module.exports = router;
