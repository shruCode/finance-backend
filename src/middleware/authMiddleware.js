const jwt = require("jsonwebtoken");
const User = require("../models/User");

module.exports = async(req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  // console.log("HEADER:", req.headers.authorization);
  // console.log("TOKEN:", token);
  // console.log("MIDDLEWARE SECRET:", process.env.JWT_SECRET);
  if (!token) {
    return res.status(401).json({ message: "No token" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    const user = await User.findById(decoded.id);

    if (!user || user.status === "inactive") {
      return res.status(403).json({ message: "Access denied" });
    }

    req.user = user;
    next();
  } catch (err) {
    console.error("JWT ERROR:", err.message);
    res.status(401).json({ message: "Invalid token" });
  }
};