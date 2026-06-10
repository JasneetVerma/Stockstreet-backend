import express from "express";
import { getPortfolio } from "../controllers/portfolioController.js";
import isAuthenticated from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", isAuthenticated, getPortfolio);

export default router;