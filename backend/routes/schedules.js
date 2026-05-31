const express = require("express");
const router = express.Router();
const { schedules } = require("../data/db");

// GET /api/schedules/:doctorId  — optionally filter by ?date=YYYY-MM-DD
router.get("/:doctorId", (req, res) => {
  const { doctorId } = req.params;
  const { date } = req.query;

  let slots = schedules[doctorId];
  if (!slots) return res.status(404).json({ success: false, message: "No schedule found for this doctor" });

  // Only return future available slots
  const today = new Date().toISOString().split("T")[0];
  slots = slots.filter((s) => s.date >= today && !s.booked);

  if (date) {
    slots = slots.filter((s) => s.date === date);
  }

  // Group by date
  const grouped = slots.reduce((acc, slot) => {
    if (!acc[slot.date]) acc[slot.date] = [];
    acc[slot.date].push(slot);
    return acc;
  }, {});

  res.json({ success: true, data: grouped });
});

module.exports = router;