const User = require("../models/user");
const jwt = require("jsonwebtoken");

// VERIFY TOKEN
exports.verifyToken = async (req, res, next) => {
  const authHeader = req.headers.authorization || req.headers.Authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized: No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);

    if (!user || user.status !== "active") {
      return res.status(401).json({ message: "Unauthorized: User is inactive or not found" });
    }

    req.user = {
      id: user._id.toString(),
      role: user.role,
      status: user.status
    };

    next();
  } catch (err) {
    return res.status(401).json({ message: "Unauthorized: Token is invalid or expired" });
  }
};