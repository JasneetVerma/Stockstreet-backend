import express from "express";
import { getTransactions } from "../controllers/transactionController.js";
import isAuthenticated from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", isAuthenticated, getTransactions);

export default router;