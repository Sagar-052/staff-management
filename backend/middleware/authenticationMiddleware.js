const jwt = require("jsonwebtoken");
const JWT_SECRET = process.env.JWT_SECRET; // from .env

const auth = (req, res, next) => {
  const token = req.header("Authorization")?.replace("Bearer ", "");
  if (!token) return res.status(401).json({ success: false, message: "No token" });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded.id;
    req.role = decoded.role;
    next();
  } catch (err) {
    res.status(401).json({ success: false, message: "Invalid token" });
  }
};

const adminOnly = (req, res, next) => {
  if (req.role !== "admin") {
    return res.status(403).json({ success: false, message: "Access denied" });
  }
  next();
};

module.exports = { auth, adminOnly };
