const express = require("express");
const router = express.Router();
const {
  register,
  login,
  updateProfile
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");


router.get("/profile", protect, (req, res) => {
  res.json(req.user);
});
// Profile route
router.put("/profile", protect,updateProfile);

router.post("/register", register);
router.post("/login", login);

module.exports = router;
