// const express = require('express');
// const router = express.Router();
// const authMiddleware = require('../middlewares/auth');
// const medicineController = require('../controllers/medicineController');
// // All medicine routes require authentication
// router.use(authMiddleware);

// // Medicine CRUD routes
// router.post('/', medicineController.addMedicine);
// router.get('/', medicineController.getMedicines);
// router.get('/:id', medicineController.getMedicineById);
// router.put('/:id', medicineController.updateMedicine);
// router.delete('/:id', medicineController.deleteMedicine);

// module.exports = router;
// const express = require('express');
// const router = express.Router();

// // Temporary inline route handlers (no controller needed)
// router.get('/', (req, res) => {
//   res.json({ 
//     message: 'Get all medicines',
//     status: 'success' 
//   });
// });

// router.get('/:id', (req, res) => {
//   res.json({ 
//     message: `Get medicine with id: ${req.params.id}`,
//     status: 'success' 
//   });
// });

// router.post('/', (req, res) => {
//   res.json({ 
//     message: 'Create new medicine',
//     status: 'success' 
//   });
// });

// module.exports = router;
const express = require("express");
const router = express.Router();
const Medicine = require("../models/medicine");
const protect = require("../middleware/authMiddleware");

// ✅ All medicine routes are protected
router.use(protect);

// ─────────────────────────────────────────
// @route   GET /api/medicines
// @desc    Get all medicines for logged in user (with pagination + search)
// @access  Private
// ─────────────────────────────────────────
router.get("/", async (req, res) => {
  try {
    const { search = "", page = 1, limit = 3 } = req.query;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    // ✅ Build search filter — only for this user's medicines
    const filter = {
      user: req.user._id,
      ...(search
        ? { name: { $regex: search, $options: "i" } } // case-insensitive search
        : {}),
    };

    const total = await Medicine.countDocuments(filter);
    const medicines = await Medicine.find(filter)
      .sort({ createdAt: -1 }) // newest first
      .skip(skip)
      .limit(limitNum);

    res.json({
      medicines,
      total,
      page: pageNum,
      totalPages: Math.ceil(total / limitNum),
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ─────────────────────────────────────────
// @route   POST /api/medicines
// @desc    Add a new medicine (max 5 per user)
// @access  Private
// ─────────────────────────────────────────
router.post("/", async (req, res) => {
  try {
    const { name, stock } = req.body;

    if (!name || stock === undefined) {
      return res.status(400).json({ message: "Name and stock are required" });
    }

    // ✅ Check medicine limit — max 5 per user
    const count = await Medicine.countDocuments({ user: req.user._id });
    if (count >= 5) {
      return res.status(400).json({
        message: "You can only add up to 5 medicines",
      });
    }

    const medicine = await Medicine.create({
      name,
      stock,
      user: req.user._id,
    });

    res.status(201).json({ message: "Medicine added successfully", medicine });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ─────────────────────────────────────────
// @route   GET /api/medicines/:id
// @desc    Get single medicine by ID
// @access  Private
// ─────────────────────────────────────────
router.get("/:id", async (req, res) => {
  try {
    const medicine = await Medicine.findOne({
      _id: req.params.id,
      user: req.user._id, // ✅ ensure it belongs to this user
    });

    if (!medicine) {
      return res.status(404).json({ message: "Medicine not found" });
    }

    res.json({ medicine });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ─────────────────────────────────────────
// @route   PUT /api/medicines/:id
// @desc    Update medicine
// @access  Private
// ─────────────────────────────────────────
router.put("/:id", async (req, res) => {
  try {
    const { name, stock } = req.body;

    const medicine = await Medicine.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id }, // ✅ only update own medicine
      { name, stock },
      { new: true, runValidators: true }
    );

    if (!medicine) {
      return res.status(404).json({ message: "Medicine not found" });
    }

    res.json({ message: "Medicine updated successfully", medicine });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ─────────────────────────────────────────
// @route   DELETE /api/medicines/:id
// @desc    Delete medicine
// @access  Private
// ─────────────────────────────────────────
router.delete("/:id", async (req, res) => {
  try {
    const medicine = await Medicine.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id, // ✅ only delete own medicine
    });

    if (!medicine) {
      return res.status(404).json({ message: "Medicine not found" });
    }

    res.json({ message: "Medicine deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;