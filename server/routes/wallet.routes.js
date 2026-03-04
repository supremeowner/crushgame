const express = require("express")
const router = express.Router()
const User = require("../models/User")

router.get("/:wallet", async (req, res) => {
  try {
    const user = await User.findOne({ wallet: req.params.wallet })

    if (!user) {
      return res.status(404).json({ error: "User not found" })
    }

    res.json({
      realBalance: user.realBalance,
      demoBalance: user.demoBalance
    })

  } catch (err) {
    res.status(500).json({ error: "Server error" })
  }
})

module.exports = router
