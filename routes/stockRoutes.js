import express from "express";
import {
  getStockQuote,
  searchStock,
  buyStock,
  sellStock
} from "../controllers/stockController.js";
import isAuthenticated from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/test", (req, res) => {
  res.send("Stock route working");
});

router.get("/quote/:symbol", getStockQuote);
router.get("/search/:query", searchStock);

router.post("/buy", isAuthenticated, buyStock);
router.post("/sell", isAuthenticated, sellStock);
export default router;