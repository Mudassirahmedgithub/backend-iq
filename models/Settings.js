const mongoose = require("mongoose");

const settingsSchema = new mongoose.Schema({
  collegeName: String,
  address: String,
  phone: String,
  email: String,
  website: String,

  adminName: String,
  username: String,
  password: String,

  academicYear: String,
  collegeTiming: String,

  // Attendance Settings
  attendanceStartTime: {
    type: String,
    default: "09:00",
  },

  attendanceCloseTime: {
    type: String,
    default: "09:20",
  },

  gracePeriod: {
    type: Number,
    default: 5,
  },

  autoCloseAttendance: {
    type: Boolean,
    default: true,
  },

  // Notification Settings
  notificationMode: {
    type: String,
    default: "afterAttendance",
  },

  notificationDelay: {
    type: Number,
    default: 10,
  },

  notificationFixedTime: {
    type: String,
    default: "09:30",
  },

  smsEnabled: {
    type: Boolean,
    default: true,
  },

  manualSmsMode: {
    type: Boolean,
    default: false,
  },

  smsProvider: String,
  smsApiKey: String,
  smsSenderId: String,
  smsTemplate: String,

  emailNotification: Boolean,
  parentNotification: Boolean,
});

module.exports = mongoose.model("Settings", settingsSchema);
