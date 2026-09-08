const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({
  roll: Number,

  studentName: String,

  parentPhone: String,

  type: String, // SMS / WhatsApp

  message: String,

  status: String, // Pending, Sent, Failed

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Notification", notificationSchema);
