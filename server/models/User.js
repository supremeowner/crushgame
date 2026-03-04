const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
  wallet: { type: String, unique: true },
  realBalance: { type: Number, default: 0 },
  demoBalance: { type: Number, default: 100 },
  stats: {
    totalBets: { type: Number, default: 0 },
    totalWin: { type: Number, default: 0 },
    totalLose: { type: Number, default: 0 },
    profit: { type: Number, default: 0 }
  }
}, { timestamps: true })

module.exports = mongoose.model("User", userSchema)
