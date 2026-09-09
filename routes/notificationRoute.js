const express = require("express");
const router = express.Router();

const Notification = require("../models/notification");

// ===================== NOTIFICATION APIs =====================

// Create Notification
router.post("/", async (req, res) => {
  try {
    const notification = new Notification(req.body);

    await notification.save();

    res.json(notification);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      error: err.message,
    });
  }
});

// Get Notifications
router.get("/", async (req, res) => {
  try {
    const notifications = await Notification.find().sort({
      createdAt: -1,
    });

    res.json(notifications);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      error: err.message,
    });
  }
});

module.exports = router;