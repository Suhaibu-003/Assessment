
const express = require("express");
const router = express.Router();

const {
  register,
  login,
  getDevelopers
} = require("../controllers/authController");
const protect = require("../middleware/authMiddleware");

router.post("/register", register);
router.post("/login", login);
router.get("/developers", protect, protect.requireAdmin, getDevelopers);

module.exports = router;
