const express = require("express");
const router = express.Router();
const {
  getDashboard,
  getProfile,
  updateProfile,
  changePassword,
  updatePreferences,
  deleteAccount
} = require("../controllers/userController");
const { verifyToken } = require("../middleware/authMiddleware");

router.get("/dashboard", verifyToken, getDashboard);
router.get("/profile", verifyToken, getProfile);
router.put("/profile", verifyToken, updateProfile);
router.put("/change-password", verifyToken, changePassword);
router.put("/preferences", verifyToken, updatePreferences);
router.delete("/delete-account", verifyToken, deleteAccount);

module.exports = router;
