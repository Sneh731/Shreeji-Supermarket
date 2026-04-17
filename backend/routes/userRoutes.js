const express = require("express");
const { getUserProfile } = require("../controllers/userController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/profile", protect, getUserProfile);
router.get("/admin", protect, authorize("admin"), (req, res) => {
  res.json({ message: "Admin access granted", user: req.user });
});

module.exports = router;
