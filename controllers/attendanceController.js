const Attendance = require("../models/Attendance");
const Student = require("../models/Student");

const sendSMS = require("../services/smsService");
const sendWhatsApp = require("../services/whatsappService");

// Mark Attendance
const markAttendance = async (req, res) => {
  try {
    const { roll, date } = req.body;

    const alreadyMarked = await Attendance.findOne({
      roll,
      date,
    });

    if (alreadyMarked) {
      return res.json({
        message: "Attendance already marked today",
        attendance: alreadyMarked,
      });
    }

    const attendance = new Attendance(req.body);
    await attendance.save();

    res.json({
      message: "Attendance Saved",
      attendance,
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

// Get Attendance
const getAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.find().sort({
      _id: -1,
    });

    res.json(attendance);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

// Get Attendance by Roll
const getAttendanceByRoll = async (req, res) => {
  try {
    const attendance = await Attendance.find({
      roll: req.params.roll,
    });

    res.json(attendance);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

// Manual Attendance
const manualAttendance = async (req, res) => {
  try {
    const records = req.body;

    for (const record of records) {
      const already = await Attendance.findOne({
        roll: record.roll,
        date: record.date,
      });

      if (!already) {
        await Attendance.create(record);
      }
    }

    res.json({
      message: "Manual Attendance Saved",
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

// Mark Absent
const markAbsent = async (req, res) => {
  try {
    const { date } = req.body;

    const students = await Student.find();

    const presentStudents = await Attendance.find({
      date,
      status: "Present",
    });

    const presentRolls = presentStudents.map((s) => s.roll);

    for (const student of students) {
      if (!presentRolls.includes(student.roll)) {
        const alreadyExists = await Attendance.findOne({
          roll: student.roll,
          date,
        });

        if (!alreadyExists) {
          await Attendance.create({
            roll: student.roll,
            name: student.name,
            class: student.class,
            date,
            time: "-",
            status: "Absent",
          });

          // Send SMS and WhatsApp notification
          if (student.parentPhone) {
            const message =
              `Dear Parent,\n` +
              `${student.name} is absent today from IQBALIA Junior College.\n` +
              `Please contact the college if required.`;

            console.log("Student:", student.name);
            console.log("Parent Phone:", student.parentPhone);
            console.log("Sending SMS...");

            await sendSMS(student.parentPhone, message);

            await sendWhatsApp(student.parentPhone, student.name);
          }
        }
      }
    }

    res.json({
      success: true,
      message: "Absent students marked.",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
    });
  }
};

module.exports = {
  markAttendance,
  getAttendance,
  getAttendanceByRoll,
  manualAttendance,
  markAbsent,
};
