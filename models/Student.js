const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  roll: {
    type: Number,
    required: true,
    unique: true,
  },

  name: String,
  father: String,
  mother: String,
  class: String,
  section: String,
  teacher: String,
  phone: String,
  parentPhone: String,
  address: String,
  photo: String,

  // Old descriptor (keep for existing students)
  descriptor: {
    type: [Number],
    default: [],
  },

  // New multiple descriptors
  descriptors: {
    type: [[Number]],
    default: [],
  },
});

module.exports = mongoose.model("Student", studentSchema);
