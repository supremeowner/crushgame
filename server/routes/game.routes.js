const express = require("express")
const router = express.Router()

router.get("/status", (req, res) => {
  res.json({ status: "Game server running" })
})

module.exports = router
