const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// API routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/crops", require("./routes/cropRoutes"));

// Serve frontend folder (index.html, login.html, css, js, etc.)
app.use(express.static(path.join(__dirname, "..", "AGRISPHERE")));

// Home page -> index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "AGRISPHERE", "index.html"));
});

// ✅ NEW: Login page -> login.html
app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "AGRISPHERE", "login.html"));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
