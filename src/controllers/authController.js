const authService = require("../services/authService");
const { successResponse, errorResponse } = require("../utils/common/response");

//REGISTER
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Service handles: duplicate check, hashing, DB save
    const data = await authService.registerUser(name, email, password);

    return successResponse(res, 201, "User registered successfully", data);
  } catch (error) {
    return errorResponse(
      res,
      error.statusCode || 500,
      error.message || "Internal Server Error",
    );
  }
};

//LOGIN
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    // Service handles: user lookup, password compare, JWT sign
    const data = await authService.loginUser(email, password);

    return successResponse(res, 200, "Login successful", data);
  } catch (error) {
    console.error(error);
    return errorResponse(
      res,
      error.statusCode || 500,
      error.message || "Internal Server Error",
    );
  }
};

//PROFILE 
// authMiddleware runs before this and puts decoded JWT into req.user
exports.profile = async (req, res) => {
  try {
    // req.user.id is set by authMiddleware after verifying the JWT
    const data = await authService.getProfile(req.user.id);

    return successResponse(res, 200, "Profile fetched successfully", data);
  } catch (error) {
    console.error(error);
    return errorResponse(
      res,
      error.statusCode || 500,
      error.message || "Internal Server Error",
    );
  }
};
