const express = require("express");
const cors = require("cors");
const path = require("path");

const corsOptions = require("./config/cors");

const studentRoutes = require("./routes/studentRoute");
const attendanceRoutes = require("./routes/attendanceRoute");
const teacherRoutes = require("./routes/teacherRoute");
const notificationRoutes = require("./routes/notificationRoute");
const settingsRoutes = require("./routes/settingsRoute");
const holidayRoutes = require("./routes/holidayRoute");
const uploadRoutes = require("./routes/uploadRoute");

const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();

// ====================== MIDDLEWARE ======================

app.use(cors(corsOptions));

app.use(express.json());

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ====================== HEALTH CHECK ======================

app.get("/", (req, res) => {
  res.send("Iqbalia Connect Backend is Running");
});

// ====================== ROUTES ======================

// ====================== ROUTES ======================

app.use("/students", studentRoutes);

app.use("/attendance", attendanceRoutes);

app.use("/teacher", teacherRoutes);
app.use("/teachers", teacherRoutes);

app.use("/notifications", notificationRoutes);

app.use("/settings", settingsRoutes);

app.use("/holidays", holidayRoutes);

app.use("/upload", uploadRoutes);

// ====================== ERROR HANDLER ======================

app.use(errorMiddleware);

module.exports = app;