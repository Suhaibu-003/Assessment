
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createBug,
  getBugs,
  getBugById,
  updateBug,
  deleteBug
} = require("../controllers/bugController");

router.post("/", protect, createBug);
router.get("/", protect, getBugs);
router.get("/:id", protect, getBugById);
router.put("/:id", protect, updateBug);
router.delete("/:id", protect, deleteBug);

module.exports = router;
