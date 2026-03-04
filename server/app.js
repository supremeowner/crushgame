const express = require("express")
const path = require("path")

const app = express()

app.use(express.json())

// если будет фронт внутри сервера
app.use(express.static(path.join(__dirname, "../client")))

// routes
app.use("/api/auth", require("./routes/auth.routes"))
app.use("/api/game", require("./routes/game.routes"))
app.use("/api/wallet", require("./routes/wallet.routes"))

module.exports = app
