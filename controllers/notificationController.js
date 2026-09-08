const Notification = require("../models/Notification");

// Create Notification
const createNotification = async (req, res) => {
  try {
    const notification = new Notification(req.body);

    await notification.save();

    res.json(notification);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      error: err.message,
    });
  }
};

// Get Notifications
const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find().sort({
      createdAt: -1,
    });

    res.json(notifications);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      error: err.message,
    });
  }
};

module.exports = {
  createNotification,
  getNotifications,
};
