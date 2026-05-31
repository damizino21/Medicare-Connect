const express = require("express");
const cors = require("cors");
const app = express();

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors({ origin: "*" })); // In production: restrict to your frontend domain
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logger
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// ─── Routes ──────────────────────────────────────────────────────────────────
app.use("/api/departments", require("./routes/departments"));
app.use("/api/doctors", require("./routes/doctors"));
app.use("/api/schedules", require("./routes/schedules"));
app.use("/api/appointments", require("./routes/appointments"));

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "MediCare Connect API is running",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

// ─── 404 Handler ─────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.url} not found` });
});

// ─── Error Handler ────────────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: "Internal server error", error: err.message });
});

// ─── Start ───────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`\n🏥 MediCare Connect API`);
  console.log(`✅ Server running at http://localhost:${PORT}`);
  console.log(`📋 Endpoints:`);
  console.log(`   GET  /api/health`);
  console.log(`   GET  /api/departments`);
  console.log(`   GET  /api/doctors?search=&department=&available=true`);
  console.log(`   GET  /api/schedules/:doctorId`);
  console.log(`   POST /api/appointments`);
  console.log(`   GET  /api/appointments/confirm/:confirmationNumber`);
  console.log(`   GET  /api/appointments/patient/:email\n`);
});