const express = require("express");
const {
  registerUser,
  loginUser,
  refreshToken,
  logoutUser
} = require("../controllers/authController");
const { validateRequest } = require("../middleware/validateMiddleware");
const {
  registerValidator,
  loginValidator,
  refreshValidator
} = require("../utils/validators");

const router = express.Router();

router.post("/register", registerValidator, validateRequest, registerUser);
router.post("/login", loginValidator, validateRequest, loginUser);
router.post("/refresh", refreshValidator, validateRequest, refreshToken);
router.post("/logout", refreshValidator, validateRequest, logoutUser);

module.exports = router;
