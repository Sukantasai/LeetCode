const jwt = require("jsonwebtoken");
const redisClient = require("../config/redis");
const User = require("../models/user");

const adminMiddleware = async (req, res, next) => {
  try {
    const { token } = req.cookies;

    if (!token) {
      return res.status(401).json({ error: "Authentication token missing" });
    }

    const payload = jwt.verify(token, process.env.JWT_KEY);

    const user = await User.findById(payload.userId);
    if(!user || user.role !== "admin") {
      return res.status(403).json({ error: "Access denied. Admins only." });
    }

    if (!user) {
      return res.status(401).json({ error: "User not found" });
    }

    const isBlocked = await redisClient.exists(`token:${token}`);

    if (isBlocked) {
      return res.status(401).json({
        error: "Token expired / user already logged out"
      });
    }

    req.user = user;
    next();

  } catch (error) {
    return res.status(401).json({ error: error.message });
  }
};

module.exports = adminMiddleware;

