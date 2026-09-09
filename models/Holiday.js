const mongoose = require("mongoose");

const holidaySchema = new mongoose.Schema({
  holidayName: {
    type: String,
    required: true,
  },

  date: {
    type: String,
    required: true,
  },

  holidayType: {
    type: String,
    default: "Government",
  },

  description: String,

  smsDisabled: {
    type: Boolean,
    default: true,
  },

  whatsappServiceDisabled: {
    type: Boolean,
    default: true,
  },
});

module.exports = mongoose.model("Holiday", holidaySchema);
