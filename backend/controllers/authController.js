const User = require("../models/User");
const jwt = require("jsonwebtoken");
const { generateAccessToken, generateRefreshToken } = require("../utils/generateToken");

const buildAuthResponse = (user, accessToken, refreshToken) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  accessToken,
  refreshToken
});

const registerUser = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      res.status(400);
      throw new Error("User already exists");
    }

    const user = await User.create({
      name,
      email,
      password,
      role: role || "user"
    });

    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);
    await user.setRefreshToken(refreshToken);
    await user.save();

    return res.status(201).json(buildAuthResponse(user, accessToken, refreshToken));
  } catch (error) {
    next(error);
  }
};

const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password))) {
      res.status(401);
      throw new Error("Invalid email or password");
    }

    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);
    await user.setRefreshToken(refreshToken);
    await user.save();

    return res.json(buildAuthResponse(user, accessToken, refreshToken));
  } catch (error) {
    next(error);
  }
};

const refreshToken = async (req, res, next) => {
  try {
    const { refreshToken: incomingToken } = req.body;

    const decoded = jwt.verify(
      incomingToken,
      process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET
    );

    const user = await User.findById(decoded.id);
    if (!user || !(await user.matchRefreshToken(incomingToken))) {
      res.status(401);
      throw new Error("Invalid refresh token");
    }

    const newAccessToken = generateAccessToken(user._id);
    const newRefreshToken = generateRefreshToken(user._id);
    await user.setRefreshToken(newRefreshToken);
    await user.save();

    return res.json(
      buildAuthResponse(user, newAccessToken, newRefreshToken)
    );
  } catch (error) {
    if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
      res.status(401);
      return next(new Error("Refresh token is invalid or expired"));
    }
    next(error);
  }
};

const logoutUser = async (req, res, next) => {
  try {
    const { refreshToken: incomingToken } = req.body;
    if (!incomingToken) {
      return res.status(200).json({ message: "Logged out successfully" });
    }

    const decoded = jwt.decode(incomingToken);
    if (decoded?.id) {
      const user = await User.findById(decoded.id);
      if (user) {
        user.refreshToken = null;
        await user.save();
      }
    }

    return res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = { registerUser, loginUser, refreshToken, logoutUser };
