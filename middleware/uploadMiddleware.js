const uploadPhoto = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        error: "No file uploaded",
      });
    }

    res.json({
      photo: `https://iqbalia-connect.onrender.com/uploads/${req.file.filename}`,
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

module.exports = {
  uploadPhoto,
};
