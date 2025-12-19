const express = require("express");
const router = express.Router();
const coord = require("../models/coordinator");

// ✅ Get all coordinators
router.get("/get-coord", async (req, res) => {
  const {email}=req.query;
  try {

    if(!email){
    const data = await coord.find({ });
        res.status(200).json({ data });

    }
    else{
      const data=await coord.find({email:email});
          res.status(200).json({ data });

    }



  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// PUT: /coordinators/update-access
router.put("/update-access", async (req, res) => {
  try {
    const { email, accessitem } = req.body;

    if (!email) return res.status(400).json({ message: "Email required" });

    const updated = await coord.findOneAndUpdate(
      { email },
      { $addToSet: { accessitem: { $each: accessitem } } }, // avoids duplicates
      { new: true }
    );

    if (!updated) return res.status(404).json({ message: "Coordinator not found" });

    res.status(200).json({ message: "Access items updated", data: updated });
  } catch (err) {
    console.error("Error updating access:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Create a new coordinator
router.post("/coordinator-create", async (req, res) => {
  try {
    const coordinator = new coord(req.body);
    await coordinator.save();

    res
      .status(201)
      .json({ success: true, message: "Coordinator created", data: coordinator });
  } catch (err) {
    console.error("Error creating coordinator:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
