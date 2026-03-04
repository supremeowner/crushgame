const http = require("http")
const { Server } = require("socket.io")
const mongoose = require("mongoose")
require("dotenv").config()

const app = require("./app")

const crashEngine = require("./engines/crashEngine")
const minesEngine = require("./engines/minesEngine")

const server = http.createServer(app)
const io = new Server(server, {
  cors: {
    origin: "*"
  }
})

// 🔥 Подключаем игровые движки
crashEngine(io)
minesEngine(io)

// 🔥 Подключаем MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.log("❌ Mongo error:", err))

const PORT = process.env.PORT || 5000

server.listen(PORT, () => {
  console.log("🚀 Server running on port", PORT)
})
