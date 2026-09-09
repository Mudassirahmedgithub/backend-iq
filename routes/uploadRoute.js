const express = require("express");
const multer = require("multer");
const path = require("path");

const router = express.Router();

// ====================== MULTER CONFIG ======================

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(
      null,
      Date.now() + path.extname(file.originalname)
    );
  },
});

const upload = multer({
  storage,
});

// ====================== UPLOAD API ======================

router.post("/", upload.single("photo"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      error: "No file uploaded",
    });
  }

  res.json({
    photo: `https://iqbalia-connect.onrender.com/uploads/${req.file.filename}`,
  });
});

module.exports = router;