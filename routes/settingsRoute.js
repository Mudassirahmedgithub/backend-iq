const express = require("express");
const router = express.Router();

const Settings = require("../models/Settings");

// ====================== SETTINGS APIs ======================

// Get Settings
router.get("/", async (req, res) => {
  try {
    let settings = await Settings.findOne();

    if (!settings) {
      settings = await Settings.create({
        collegeName: "IQBALIA Junior College",
        address: "",
        phone: "",
        email: "",
        website: "",

        adminName: "Administrator",
        username: "admin",
        password: "",

        academicYear: "2026-27",
        collegeTiming: "9:00 AM - 4:00 PM",

        attendanceStartTime: "09:00",
        attendanceCloseTime: "09:20",

        gracePeriod: 5,

        autoCloseAttendance: true,

        notificationMode: "afterAttendance",

        notificationDelay: 10,

        notificationFixedTime: "09:30",

        smsEnabled: true,
        manualSmsMode: false,

        smsProvider: "",
        smsApiKey: "",
        smsSenderId: "",

        smsTemplate:
          "Dear Parent, your child {name} is absent today at IQBALIA Junior College.",

        emailNotification: false,
        parentNotification: true,
      });
    }

    res.json(settings);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

// Update Settings
router.put("/", async (req, res) => {
  try {
    let settings = await Settings.findOne();

    if (!settings) {
      settings = new Settings(req.body);
    } else {
      Object.assign(settings, req.body);
    }

    await settings.save();

    res.json(settings);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

module.exports = router;