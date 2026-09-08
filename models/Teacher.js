const mongoose = require("mongoose");

const teacherSchema = new mongoose.Schema({
  name: String,

  username: {
    type: String,
    unique: true,
  },

  password: String,
  phone: String,
  subject: String,
  class: String,
  section: String,

  active: {
    type: Boolean,
    default: true,
  },
});

module.exports = mongoose.model("Teacher", teacherSchema);
