
const express = require("express");
const path = require("path");

const app = express();

const PORT = process.env.PORT || 3000;

const BACKEND_URL =
    process.env.BACKEND_URL || "http://127.0.0.1:5000";

app.use(express.static(path.join(__dirname, "public")));

app.get("/api", async (req, res) => {
    try {
        const response = await fetch(`${BACKEND_URL}/api`);
        const data = await response.json();

        res.json(data);

    } catch (error) {
        res.status(500).json({
            status: "error",
            message: "Unable to connect to Flask backend"
        });
    }
});

app.get("/health", (req, res) => {
    res.json({
        status: "healthy",
        service: "Express Frontend"
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express server running on port ${PORT}`);
    console.log(`Backend URL: ${BACKEND_URL}`);
});
