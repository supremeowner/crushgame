const mongoose = require("mongoose")

const betSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  game: String,
  amount: Number,
  multiplier: Number,
  result: String,
  mode: String
}, { timestamps: true })

module.exports = mongoose.model("Bet", betSchema)
