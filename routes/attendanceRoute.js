const express = require("express");

const {
  markAttendance,
  getAttendance,
  getAttendanceByRoll,
  manualAttendance,
  markAbsent,
} = require("../controllers/attendanceController");

const router = express.Router();

// Mark Attendance
router.post("/", markAttendance);

// Get All Attendance
router.get("/", getAttendance);

// Get Attendance by Roll
router.get("/:roll", getAttendanceByRoll);

// Manual Attendance
router.post("/manual", manualAttendance);

// Mark Absent
router.post("/mark-absent", markAbsent);

module.exports = router;
