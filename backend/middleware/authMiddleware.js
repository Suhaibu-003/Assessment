
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const User = require("../models/User");

const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Not authorized. Token required."
    });
  }

  let decoded;
  try {
    const token = authHeader.slice("Bearer ".length).trim();
    if (!token) {
      return res.status(401).json({
        message: "Not authorized. Token required."
      });
    }
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({
      message: "Invalid or expired token"
    });
  }

  try {
    if (!decoded.id || !mongoose.isObjectIdOrHexString(decoded.id)) {
      return res.status(401).json({
        message: "Invalid or expired token"
      });
    }

    const user = await User.findById(decoded.id).select("_id role");

    if (!user) {
      return res.status(401).json({
        message: "Invalid or expired token"
      });
    }

    req.user = {
      id: user._id.toString(),
      role: user.role
    };

    return next();
  } catch (error) {
    return next(error);
  }
};

protect.requireAdmin = (req, res, next) => {
  if (req.user?.role !== "Admin") {
    return res.status(403).json({ message: "Admin access required" });
  }
  return next();
};

module.exports = protect;
