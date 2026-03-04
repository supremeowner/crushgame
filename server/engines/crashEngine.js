const User = require("../models/User")
const Bet = require("../models/Bet")

let currentMultiplier = 1
let crashPoint = 1
let isRunning = false

let activeBets = {}

function generateCrashPoint() {
  const r = Math.random()
  return Number((1 / (1 - r)).toFixed(2))
}

function initCrashEngine(io) {

  io.on("connection", (socket) => {

    socket.on("crash:bet", async ({ wallet, amount, mode }) => {
      if (!isRunning) return

      const user = await User.findOne({ wallet })
      if (!user) return

      const balanceField = mode === "real" ? "realBalance" : "demoBalance"

      if (user[balanceField] < amount) {
        socket.emit("crash:error", "Недостаточно средств")
        return
      }

      user[balanceField] -= amount
      await user.save()

      activeBets[wallet] = {
        amount,
        mode,
        cashedOut: false
      }

      socket.emit("crash:betAccepted", amount)
    })

    socket.on("crash:cashout", async ({ wallet }) => {
      const bet = activeBets[wallet]
      if (!bet || bet.cashedOut) return

      bet.cashedOut = true

      const win = bet.amount * currentMultiplier

      const user = await User.findOne({ wallet })
      const balanceField = bet.mode === "real" ? "realBalance" : "demoBalance"

      user[balanceField] += win
      await user.save()

      await Bet.create({
        userId: user._id,
        game: "crash",
        amount: bet.amount,
        multiplier: currentMultiplier,
        result: "win",
        mode: bet.mode
      })

      socket.emit("crash:cashed", win)
    })

  })

  function startRound() {

    currentMultiplier = 1
    crashPoint = generateCrashPoint()
    isRunning = true
    activeBets = {}

    io.emit("crash:start")

    const interval = setInterval(async () => {

      currentMultiplier += 0.02
      io.emit("crash:update", currentMultiplier)

      if (currentMultiplier >= crashPoint) {

        clearInterval(interval)
        isRunning = false

        for (const wallet in activeBets) {

          const bet = activeBets[wallet]

          if (!bet.cashedOut) {

            const user = await User.findOne({ wallet })

            await Bet.create({
              userId: user._id,
              game: "crash",
              amount: bet.amount,
              multiplier: crashPoint,
              result: "lose",
              mode: bet.mode
            })
          }
        }

        io.emit("crash:end", crashPoint)

        setTimeout(startRound, 5000)
      }

    }, 100)
  }

  startRound()
}

module.exports = { initCrashEngine }
