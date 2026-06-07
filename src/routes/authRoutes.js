const express = require("express");
const { validateRegister } = require("../middleware/validationMiddleware");

const {
  register,
  login
} = require(
  "../controllers/authController"
);

const router = express.Router();

router.post(
  "/register",
  validateRegister,
  register
);

router.post(
  "/login",
  login
);

module.exports = router;