import express from "express";
import isAuthenticated from "../middleware/authMiddleware.js";

import {
  register,
  login,
  logout,
  getProfile,
} from "../controllers/authController.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);

router.get("/me", isAuthenticated, getProfile);

export default router;