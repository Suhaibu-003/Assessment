const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();
const protect = require("../middleware/authMiddleware");

const {
  createBug,
  getBugs,
  getBugById,
  updateBug,
  deleteBug,
  addComment,
  assignBug,
  getDashboard
} = require("../controllers/bugController");

router.use(protect);
router.get("/dashboard", getDashboard);
router.param("id", (req, res, next, id) => {
  if (!mongoose.isObjectIdOrHexString(id)) {
    return res.status(400).json({ message: "Invalid bug ID" });
  }
  return next();
});

router.post("/", createBug);
router.get("/", getBugs);
router.post("/:id/comments", addComment);
router.patch("/:id/assignment", protect.requireAdmin, assignBug);
router.get("/:id", getBugById);
router.put("/:id", updateBug);
router.delete("/:id", deleteBug);

module.exports = router;