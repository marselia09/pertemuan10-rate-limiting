const express = require("express");
const rateLimit = require("express-rate-limit");
const axios = require("axios");

const app = express();
const PORT = 3000;

app.use(express.json());

const limiter = rateLimit({
    windowMs: 60 * 1000,
    max: 2,
    message: {
        error: "429 Too Many Requests - Coba lagi nanti"
    }
});

app.use(limiter);

app.post("/klasifikasi", async (req, res) => {
    try {
        const { ph, lembap_udara } = req.body;

        const response = await axios.post(
            "http://localhost:8000/prediksi.php",
            {
                ph,
                lembap_udara
            }
        );

        res.json({
            input: {
                ph,
                lembap_udara
            },
            hasil: response.data
        });

    } catch (error) {
        res.status(500).json({
            error: "Gagal menghubungi Service PHP"
        });
    }
});

app.listen(PORT, () => {
    console.log(`Service A berjalan di http://localhost:${PORT}`);
});