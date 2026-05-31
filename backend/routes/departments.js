const express = require("express");
const router = express.Router();
const { departments } = require("../data/db");

// GET /api/departments
router.get("/", (req, res) => {
  res.json({ success: true, data: departments });
});

// GET /api/departments/:id
router.get("/:id", (req, res) => {
  const dept = departments.find((d) => d.id === req.params.id);
  if (!dept) return res.status(404).json({ success: false, message: "Department not found" });
  res.json({ success: true, data: dept });
});

module.exports = router;