const express = require("express");
const router = express.Router();
const { v4: uuidv4 } = require("uuid");
const { appointments, schedules, doctors } = require("../data/db");

// POST /api/appointments — Book an appointment
router.post("/", (req, res) => {
  const { patientName, patientEmail, patientPhone, doctorId, slotId, reason, appointmentType } = req.body;

  // Validation
  if (!patientName || !patientEmail || !patientPhone || !doctorId || !slotId) {
    return res.status(400).json({
      success: false,
      message: "Missing required fields: patientName, patientEmail, patientPhone, doctorId, slotId",
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(patientEmail)) {
    return res.status(400).json({ success: false, message: "Invalid email address" });
  }

  // Find and validate slot
  const doctorSlots = schedules[doctorId];
  if (!doctorSlots) return res.status(404).json({ success: false, message: "Doctor schedule not found" });

  const slotIndex = doctorSlots.findIndex((s) => s.id === slotId);
  if (slotIndex === -1) return res.status(404).json({ success: false, message: "Time slot not found" });

  const slot = doctorSlots[slotIndex];
  if (slot.booked) return res.status(409).json({ success: false, message: "This slot is already booked. Please choose another time." });

  // Find doctor
  const doctor = doctors.find((d) => d.id === doctorId);
  if (!doctor) return res.status(404).json({ success: false, message: "Doctor not found" });

  // Mark slot as booked
  schedules[doctorId][slotIndex].booked = true;

  // Generate confirmation number
  const confirmationNumber = `MC-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substr(2, 4).toUpperCase()}`;

  // Create appointment record
  const appointment = {
    id: uuidv4(),
    confirmationNumber,
    patientName,
    patientEmail,
    patientPhone,
    doctorId,
    doctorName: doctor.name,
    doctorDepartment: doctor.department,
    doctorSpecialization: doctor.specialization,
    slotId,
    date: slot.date,
    time: slot.time,
    reason: reason || "General Consultation",
    appointmentType: appointmentType || "In-Person",
    status: "Confirmed",
    fee: doctor.fee,
    bookedAt: new Date().toISOString(),
  };

  appointments.push(appointment);

  res.status(201).json({
    success: true,
    message: "Appointment booked successfully!",
    data: appointment,
  });
});

// GET /api/appointments/:confirmationNumber — Look up by confirmation number
router.get("/confirm/:confirmationNumber", (req, res) => {
  const appt = appointments.find((a) => a.confirmationNumber === req.params.confirmationNumber);
  if (!appt) return res.status(404).json({ success: false, message: "Appointment not found" });
  res.json({ success: true, data: appt });
});

// GET /api/appointments/patient/:email — Get all appointments by patient email
router.get("/patient/:email", (req, res) => {
  const patientAppts = appointments.filter((a) => a.patientEmail.toLowerCase() === req.params.email.toLowerCase());
  res.json({ success: true, count: patientAppts.length, data: patientAppts });
});

// PATCH /api/appointments/:id/cancel — Cancel an appointment
router.patch("/:id/cancel", (req, res) => {
  const index = appointments.findIndex((a) => a.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, message: "Appointment not found" });

  const appt = appointments[index];
  if (appt.status === "Cancelled") {
    return res.status(400).json({ success: false, message: "Appointment is already cancelled" });
  }

  // Free up the slot
  const doctorSlots = schedules[appt.doctorId];
  if (doctorSlots) {
    const slotIndex = doctorSlots.findIndex((s) => s.id === appt.slotId);
    if (slotIndex !== -1) schedules[appt.doctorId][slotIndex].booked = false;
  }

  appointments[index].status = "Cancelled";
  appointments[index].cancelledAt = new Date().toISOString();

  res.json({ success: true, message: "Appointment cancelled successfully", data: appointments[index] });
});

module.exports = router;