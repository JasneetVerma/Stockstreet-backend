import { getQuote, searchStocks } from "../services/stockService.js";
import User from "../models/User.js";
import Holding from "../models/Holding.js";
import Transaction from "../models/Transaction.js";

export const getStockQuote = async (req, res) => {
  try {
    const { symbol } = req.params;

    const data = await getQuote(symbol);

    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

export const searchStock = async (req, res) => {
  try {
    const { query } = req.params;

    const data = await searchStocks(query);

    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

export const buyStock = async (req, res) => {
  try {
    const { symbol, quantity } = req.body;

    const user = await User.findById(req.userId);

    const quote = await getQuote(symbol);
    const currentPrice = quote.c;

    const totalCost = currentPrice * quantity;

    if (user.walletBalance < totalCost) {
      return res.status(400).json({
        message: "Insufficient balance",
      });
    }

    user.walletBalance -= totalCost;
    await user.save();

    let holding = await Holding.findOne({
      user: req.userId,
      symbol,
    });

    if (holding) {
      const totalShares = holding.quantity + quantity;

      holding.averageBuyPrice =
        (holding.quantity * holding.averageBuyPrice +
          quantity * currentPrice) /
        totalShares;

      holding.quantity = totalShares;

      await holding.save();
    } else {
      holding = await Holding.create({
        user: req.userId,
        symbol,
        quantity,
        averageBuyPrice: currentPrice,
      });
    }

    await Transaction.create({
      user: req.userId,
      symbol,
      type: "BUY",
      quantity,
      price: currentPrice,
      totalAmount: totalCost,
    });

    return res.status(200).json({
      message: "Stock purchased successfully",
      holding,
      walletBalance: user.walletBalance,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

export const sellStock = async (req, res) => {
  try {
    const { symbol, quantity } = req.body;

    const user = await User.findById(req.userId);

    const holding = await Holding.findOne({
      user: req.userId,
      symbol,
    });

    if (!holding || holding.quantity < quantity) {
      return res.status(400).json({
        message: "Not enough shares to sell",
      });
    }

    const quote = await getQuote(symbol);
    const currentPrice = quote.c;

    const totalAmount = currentPrice * quantity;

    user.walletBalance += totalAmount;
    await user.save();

    holding.quantity -= quantity;

    if (holding.quantity === 0) {
      await Holding.findByIdAndDelete(holding._id);
    } else {
      await holding.save();
    }

    await Transaction.create({
      user: req.userId,
      symbol,
      type: "SELL",
      quantity,
      price: currentPrice,
      totalAmount,
    });

    return res.status(200).json({
      message: "Stock sold successfully",
      walletBalance: user.walletBalance,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};