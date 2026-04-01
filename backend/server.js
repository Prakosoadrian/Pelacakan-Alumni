require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");
const morgan = require("morgan");
const { exec } = require("child_process");

const app = express();
const PORT = process.env.PORT || 3000;

// ==============================
// MIDDLEWARE
// ==============================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

// ==============================
// SERVE FRONTEND STATIC FILES
// ==============================
app.use(express.static(path.join(__dirname, "../frontend")));

// ==============================
// ROUTES
// ==============================

// Auth Route
app.use("/auth", require("./routes/auth"));

// Alumni Route (WAJIB supaya tambah manual bisa jalan)
app.use("/api/alumni", require("./routes/alumni"));

// Tracking Route (kalau kamu punya file routes/tracking.js)
app.use("/api/tracking", require("./routes/tracking"));

// ==============================
// DEFAULT ROUTE
// ==============================
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/login.html"));
});

// ==============================
// ERROR HANDLER
// ==============================
app.use((err, req, res, next) => {
  console.error("Server Error:", err);
  res.status(500).json({
    message: "Terjadi kesalahan pada server",
  });
});

// ==============================
// START SERVER
// ==============================
app.listen(PORT, () => {
  const url = `http://localhost:${PORT}`;

  console.log("=================================");
  console.log(`🚀 Server jalan di ${url}`);
  console.log("=================================");

  // Auto buka browser (Windows)
  exec(`start ${url}`);
});