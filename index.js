const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

// RECEIVES SIGNAL FROM TRADINGVIEW
app.post("/webhook", async (req, res) => {
    const data = req.body;

    console.log("Signal:", data);

    // FORWARD TO MT5 VPS (you connect later)
    try {
        await axios.post("http://YOUR_VPS_IP:5000/trade", data);
        res.send("OK");
    } catch (err) {
        console.log(err.message);
        res.status(500).send("ERROR");
    }
});

app.get("/", (req, res) => {
    res.send("TradingView bot running");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => console.log(`Running on port ${PORT}`));
