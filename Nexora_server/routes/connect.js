const express = require("express");
const router = express.Router();
const Company = require("../models/connect");

// ✅ Get all companies
router.get("/get-companies", async (req, res) => {
  try {
    const data = await Company.find({});
    res.status(200).json({ success: true, data });
  } catch (err) {
    console.error("Error fetching companies:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ✅ Create a new company (optional for adding data)
router.post("/company-create", async (req, res) => {
  try {
    const newCompany = new Company(req.body);
    await newCompany.save();
    res
      .status(201)
      .json({ success: true, message: "Company added", data: newCompany });
  } catch (err) {
    console.error("Error creating company:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
