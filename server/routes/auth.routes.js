const express = require("express")
const router = express.Router()
const User = require("../models/User")

// Создание или вход по кошельку
router.post("/login", async (req, res) => {
  try {
    const { wallet } = req.body
    if (!wallet) return res.status(400).json({ error: "No wallet" })

    let user = await User.findOne({ wallet })

    if (!user) {
      user = await User.create({ wallet })
    }

    res.json(user)
  } catch (err) {
    res.status(500).json({ error: "Server error" })
  }
})

module.exports = router
