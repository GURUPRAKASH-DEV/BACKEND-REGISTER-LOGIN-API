const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    const token = req.header("Authorization"); 

    if (!token || !token.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Access denied. No token provided.",
      });
    }

    const jwtToken = token.split(" ")[1]; //Bearer remove pannuthu.

    const decoded = jwt.verify(
      jwtToken,
      process.env.JWT_SECRET
    );

    req.user = decoded; // user details to send controller

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid token",
    });
  }
};

module.exports = authMiddleware;