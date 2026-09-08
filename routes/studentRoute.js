const express = require("express");

const {
  addStudent,
  getStudents,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");

const router = express.Router();

// Add Student
router.post("/", addStudent);

// Get Students
router.get("/", getStudents);

// Update Student
router.put("/:roll", updateStudent);

// Delete Student
router.delete("/:roll", deleteStudent);

module.exports = router;
