import Holding from "../models/Holding.js";
import User from "../models/User.js";
import { getQuote } from "../services/stockService.js";

export const getPortfolio = async (req, res) => {
  try {
    const user = await User.findById(req.userId);

    const holdings = await Holding.find({
      user: req.userId,
    });

    let totalPortfolioValue = 0;

    const portfolioData = await Promise.all(
      holdings.map(async (holding) => {
        const quote = await getQuote(holding.symbol);

        const currentPrice = quote.c;

        const currentValue = currentPrice * holding.quantity;

        const investedValue =
          holding.averageBuyPrice * holding.quantity;

        const profitLoss = currentValue - investedValue;

        totalPortfolioValue += currentValue;

        return {
          symbol: holding.symbol,
          quantity: holding.quantity,
          averageBuyPrice: holding.averageBuyPrice,
          currentPrice,
          currentValue,
          profitLoss,
        };
      })
    );

    return res.status(200).json({
      walletBalance: user.walletBalance,
      totalPortfolioValue,
      totalNetWorth: user.walletBalance + totalPortfolioValue,
      holdings: portfolioData,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};