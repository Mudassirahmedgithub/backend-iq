const Student = require("../models/Student");
const Teacher = require("../models/Teacher");

// Add Student
const addStudent = async (req, res) => {
  try {
    console.log("Descriptors received:", req.body.descriptors?.length);
    console.log("BODY RECEIVED:");
    console.log(req.body);

    const student = new Student(req.body);
    const savedStudent = await student.save();

    console.log("Saved Student:");
    console.log(savedStudent);

    console.log("Saved descriptors:", savedStudent.descriptors?.length);

    res.json(savedStudent);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

// Get Students
const getStudents = async (req, res) => {
  try {
    const { username } = req.query;

    // Admin gets all students
    if (!username || username === "admin") {
      const students = await Student.find().sort({ roll: 1 });
      return res.json(students);
    }

    // Teacher login
    const teacher = await Teacher.findOne({
      username,
      active: true,
    });

    if (!teacher) {
      return res.json([]);
    }

    // Only students assigned to this teacher
    const students = await Student.find({
      teacher: teacher.username,
    }).sort({ roll: 1 });

    res.json(students);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

// Update Student
const updateStudent = async (req, res) => {
  try {
    const updatedStudent = await Student.findOneAndUpdate(
      {
        roll: req.params.roll,
      },
      req.body,
      {
        new: true,
      },
    );

    res.json(updatedStudent);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

// Delete Student
const deleteStudent = async (req, res) => {
  try {
    await Student.findOneAndDelete({
      roll: req.params.roll,
    });

    res.json({
      message: "Student deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

module.exports = {
  addStudent,
  getStudents,
  updateStudent,
  deleteStudent,
};
