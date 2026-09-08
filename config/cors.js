const corsOptions = {
  origin: [
    "http://localhost:5173",
    "http://192.168.1.23:5173",
    "https://iq-frontend-one.vercel.app",
    "https://iqbalia-connect-frontend.onrender.com",
  ],
  credentials: true,
};

module.exports = corsOptions;
