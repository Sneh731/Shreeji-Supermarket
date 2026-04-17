const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    password: {
      type: String,
      required: true
    },
    refreshToken: {
      type: String,
      default: null
    },
    role: {
      type: String,
      default: "user"
    }
  },
  {
    timestamps: true
  }
);

userSchema.pre("save", async function hashPassword(next) {
  if (!this.isModified("password")) {
    return next();
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.matchPassword = async function matchPassword(enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

userSchema.methods.setRefreshToken = async function setRefreshToken(token) {
  const salt = await bcrypt.genSalt(10);
  this.refreshToken = await bcrypt.hash(token, salt);
};

userSchema.methods.matchRefreshToken = async function matchRefreshToken(token) {
  if (!this.refreshToken) {
    return false;
  }

  return bcrypt.compare(token, this.refreshToken);
};

module.exports = mongoose.model("User", userSchema);
