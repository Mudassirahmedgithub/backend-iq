const express = require("express");
const router = express.Router();

const Teacher = require("../models/Teacher");

// ====================== TEACHER APIs ======================

// Teacher Login
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const teacher = await Teacher.findOne({
      username,
      password,
      active: true,
    });

    if (!teacher) {
      return res.status(401).json({
        success: false,
        message: "Invalid Username or Password",
      });
    }

    res.json({
      success: true,
      teacher,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

// Add Teacher
router.post("/", async (req, res) => {
  try {
    const teacher = new Teacher(req.body);

    await teacher.save();

    res.json(teacher);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

// Get All Teachers
router.get("/", async (req, res) => {
  try {
    const teachers = await Teacher.find().sort({
      name: 1,
    });

    res.json(teachers);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

// Update Teacher
router.put("/:id", async (req, res) => {
  try {
    const teacher = await Teacher.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    res.json(teacher);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

// Delete Teacher
router.delete("/:id", async (req, res) => {
  try {
    await Teacher.findByIdAndDelete(req.params.id);

    res.json({
      message: "Teacher deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

module.exports = router;