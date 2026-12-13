
const jwt = require("jsonwebtoken");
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
    const token = authHeader.split(" ")[1];
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token"
    });
  }

  try {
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

module.exports = protect;
