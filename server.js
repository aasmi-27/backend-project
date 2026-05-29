const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// ✅ CORS FIX
app.use(cors());
app.use(express.json());

// Sample API
app.get("/api/data", (req, res) => {
  res.json({ message: "Backend working fine 👍" });
});

// Secure API key
app.get("/api/key", (req, res) => {
  res.json({
    key: process.env.API_KEY
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});