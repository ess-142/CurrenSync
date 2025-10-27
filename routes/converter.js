// routes/converter.js
const express = require("express");
const axios = require("axios");
const router = express.Router();

// ==============================
//  Fetch available currencies
// ==============================
router.get("/currencies", async (req, res) => {
  try {
    const response = await axios.get("https://open.er-api.com/v6/latest/USD");
    const currencies = Object.keys(response.data.rates);
    res.json({ currencies });
  } catch (error) {
    console.error("❌ Error fetching currency list:", error.message);
    res.status(500).json({ error: "Failed to fetch currencies" });
  }
});

// ==============================
//  Convert between currencies
// ==============================
router.get("/convert", async (req, res) => {
  const { from, to, amount } = req.query;

  try {
    console.log(`🔁 Converting ${amount} ${from} → ${to}`);

    // Fetch exchange rates for the source currency
    const url = `https://open.er-api.com/v6/latest/${from}`;
    console.log("Fetching:", url);

    const response = await axios.get(url);
    console.log("✅ API status:", response.status);

    const rates = response.data.rates;
    if (!rates || !rates[to]) {
      console.log("⚠️ Invalid currency code:", to);
      return res.status(400).json({ error: "Invalid currency code" });
    }

    const converted = (amount * rates[to]).toFixed(2);
    console.log(`💰 ${amount} ${from} = ${converted} ${to}`);

    res.json({ result: converted });
  } catch (error) {
    console.error("❌ Error converting currencies:", error.message);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
