const express = require("express");
const Crop = require("../models/crop");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// POST /api/crops - farmer creates listing
router.post("/", protect, async (req, res) => {
  try {
    const {
      cropName,
      variety,
      quantityQt,
      expectedPricePerQt,
      mandi,
      location
    } = req.body;

    const crop = await Crop.create({
      farmer: req.user._id,
      cropName,
      variety,
      quantityQt,
      expectedPricePerQt,
      mandi,
      location
    });

    res.status(201).json(crop);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/crops - public marketplace
router.get("/", async (req, res) => {
  try {
    const filters = {};
    if (req.query.cropName) filters.cropName = req.query.cropName;
    if (req.query.state) filters["location.state"] = req.query.state;

    const crops = await Crop.find(filters)
      .populate("farmer", "name phone district state")
      .sort({ createdAt: -1 });

    res.json(crops);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/crops/my - farmer’s own listings
router.get("/my", protect, async (req, res) => {
  try {
    const crops = await Crop.find({ farmer: req.user._id }).sort({
      createdAt: -1
    });
    res.json(crops);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;

