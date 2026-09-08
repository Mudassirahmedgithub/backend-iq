const express = require("express");
const cors = require("cors");
const path = require("path");

const corsOptions = require("./config/cors");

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

app.use("/students", studentRoutes);
app.use("/attendance", attendanceRoutes);
app.use("/teachers", teacherRoutes);
app.use("/notifications", notificationRoutes);
app.use("/settings", settingsRoutes);
app.use("/holidays", holidayRoutes);
app.use("/upload", uploadRoutes);
app.use(errorMiddleware);

module.exports = app;