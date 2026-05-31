const express = require("express");
const router = express.Router();
const { doctors } = require("../data/db");

// GET /api/doctors  — supports ?search=&department=&available=
router.get("/", (req, res) => {
  let result = [...doctors];

  const { search, department, available } = req.query;

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.specialization.toLowerCase().includes(q) ||
        d.department.toLowerCase().includes(q)
    );
  }

  if (department) {
    result = result.filter((d) => d.departmentId === department || d.department.toLowerCase() === department.toLowerCase());
  }

  if (available === "true") {
    result = result.filter((d) => d.available);
  }

  res.json({ success: true, count: result.length, data: result });
});

// GET /api/doctors/:id
router.get("/:id", (req, res) => {
  const doctor = doctors.find((d) => d.id === req.params.id);
  if (!doctor) return res.status(404).json({ success: false, message: "Doctor not found" });
  res.json({ success: true, data: doctor });
});

module.exports = router;