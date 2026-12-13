const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");

const {
  createBug,
  getBugs,
  getBugById,
  updateBug,
  deleteBug,
  addComment
} = require("../controllers/bugController");

router.post("/", protect, createBug);
router.get("/", protect, getBugs);
router.post("/:id/comments", protect, addComment);
router.get("/:id", protect, getBugById);
router.put("/:id", protect, updateBug);
router.delete("/:id", protect, deleteBug);

module.exports = router;