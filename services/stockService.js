import axios from "axios";

const BASE_URL = "https://finnhub.io/api/v1";

export const getQuote = async (symbol) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/quote?symbol=${symbol}&token=${process.env.FINNHUB_API_KEY}`
    );

    return response.data;
  } catch (error) {
    throw new Error("Failed to fetch stock quote");
  }
};

export const searchStocks = async (query) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/search?q=${query}&token=${process.env.FINNHUB_API_KEY}`
    );

    return response.data;
  } catch (error) {
    throw new Error("Failed to search stocks");
  }
};