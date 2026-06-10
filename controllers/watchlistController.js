import Watchlist from "../models/Watchlist.js";

export const addToWatchlist = async (req, res) => {
  try {
    const { symbol } = req.body;

    const existing = await Watchlist.findOne({
      user: req.userId,
      symbol: symbol.toUpperCase(),
    });

    if (existing) {
      return res.status(400).json({
        message: "Stock already in watchlist",
      });
    }

    const stock = await Watchlist.create({
      user: req.userId,
      symbol: symbol.toUpperCase(),
    });

    return res.status(201).json({
      message: "Added to watchlist",
      stock,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

export const getWatchlist = async (req, res) => {
  try {
    const watchlist = await Watchlist.find({
      user: req.userId,
    });

    return res.status(200).json({
      watchlist,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

export const removeFromWatchlist = async (req, res) => {
  try {
    const { symbol } = req.params;

    await Watchlist.findOneAndDelete({
      user: req.userId,
      symbol: symbol.toUpperCase(),
    });

    return res.status(200).json({
      message: "Removed from watchlist",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};