const express = require("express");
const router = express.Router();

const Holiday = require("../models/Holiday");

// ====================== HOLIDAY APIs ======================

// Add Holiday
router.post("/", async (req, res) => {
  try {
    const holiday = await Holiday.create(req.body);

    res.json(holiday);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

// Get Holidays
router.get("/", async (req, res) => {
  try {
    const holidays = await Holiday.find().sort({
      date: 1,
    });

    res.json(holidays);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

// Update Holiday
router.put("/:id", async (req, res) => {
  try {
    const holiday = await Holiday.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    res.json(holiday);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

// Delete Holiday
router.delete("/:id", async (req, res) => {
  try {
    await Holiday.findByIdAndDelete(req.params.id);

    res.json({
      message: "Holiday Deleted Successfully",
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

module.exports = router;