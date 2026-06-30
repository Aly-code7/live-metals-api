const express = require("express");
const cors = require("cors");

const { getIsaghaPrices } = require("./isagha");
const { getNagmPrices } = require("./nagm");

const app = express();

app.use(cors());

let cache = null;
let cacheTime = 0;

const CACHE_DURATION = 60 * 1000; // دقيقة

async function getPrices() {
  const now = Date.now();

  if (cache && now - cacheTime < CACHE_DURATION) {
    return cache;
  }

  const [isagha, nagm] = await Promise.all([
    getIsaghaPrices(),
    getNagmPrices(),
  ]);

  cache = {
  updatedAt: new Date().toISOString(),

  prices: {
    // iSagha
    isagha_gold24_sell: isagha.gold24?.sell,
    isagha_gold24_buy: isagha.gold24?.buy,

    isagha_gold22_sell: isagha.gold22?.sell,
    isagha_gold22_buy: isagha.gold22?.buy,

    isagha_gold21_sell: isagha.gold21?.sell,
    isagha_gold21_buy: isagha.gold21?.buy,

    isagha_gold18_sell: isagha.gold18?.sell,
    isagha_gold18_buy: isagha.gold18?.buy,

    isagha_pound_sell: isagha.pound?.sell,
    isagha_pound_buy: isagha.pound?.buy,

    // Nagm El Din
    nagm_gold24: nagm.gold24,
    nagm_gold21: nagm.gold21,
    nagm_gold18: nagm.gold18,
    nagm_silver999: nagm.silver
  }
};

  cacheTime = now;

  return cache;
}

app.get("/", (req, res) => {
  res.json({
    message: "Live Metals API",
    endpoints: ["/prices"],
  });
});

app.get("/prices", async (req, res) => {
  try {
    const prices = await getPrices();
    res.json(prices);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: err.message,
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});