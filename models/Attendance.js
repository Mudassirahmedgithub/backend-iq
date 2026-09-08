const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  roll: Number,
  name: String,
  class: String,
  date: String,
  time: String,
  status: String,
});

module.exports = mongoose.model("Attendance", attendanceSchema);
