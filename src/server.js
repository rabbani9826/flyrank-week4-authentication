require("dotenv").config();

const express = require("express");
const supabase = require("./config/supabase");
const authRoutes = require("./routes/authRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "FlyRank Authentication API is running!"
    });
});

// Authentication routes
app.use("/api/auth", authRoutes);

// Health check
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "FlyRank Auth API is running",
        supabaseConfigured: Boolean(
            process.env.SUPABASE_URL && process.env.SUPABASE_KEY
        )
    });
});

// Public information
app.get("/public/info", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to FlyRank Auth API",
        version: "1.0.0"
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log("Supabase client initialized");
});