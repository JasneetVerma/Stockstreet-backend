import express from "express";
import isAuthenticated from "../middleware/authMiddleware.js";

import {
  addToWatchlist,
  getWatchlist,
  removeFromWatchlist,
} from "../controllers/watchlistController.js";

const router = express.Router();

router.post("/add", isAuthenticated, addToWatchlist);

router.get("/", isAuthenticated, getWatchlist);

router.delete("/:symbol", isAuthenticated, removeFromWatchlist);

export default router;