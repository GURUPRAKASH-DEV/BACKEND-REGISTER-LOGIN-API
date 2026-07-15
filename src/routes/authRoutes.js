

const express = require("express");
const router = express.Router();

const {
  register,
  login,
  profile,
} = require("../controllers/authController");

const { registerValidation ,loginValidation} = require("../validations/auth/authValidation");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/register", registerValidation, register);
router.post("/login", loginValidation, login);

router.get("/profile", authMiddleware, profile)

module.exports = router;