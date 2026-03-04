const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
app.use(express.json());

// =======================
// 🔹 Подключение к MongoDB
// =======================
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.log("❌ Mongo error:", err));

// =======================
// 🔹 Раздача фронта
// =======================
app.use(express.static(path.join(__dirname, "public")));

// ГЛАВНОЕ — чтобы не было Cannot GET /
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// =======================
// 🔹 Тестовый API
// =======================
app.get("/api/ping", (req, res) => {
  res.json({ status: "Server working" });
});

// =======================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("🚀 Server started on port " + PORT);
});
