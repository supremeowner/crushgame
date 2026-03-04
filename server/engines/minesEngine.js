const User = require("../models/User")
const Bet = require("../models/Bet")

let activeGames = {}

function generateMines(count) {
  const mines = new Set()
  while (mines.size < count) {
    mines.add(Math.floor(Math.random() * 25))
  }
  return Array.from(mines)
}

function calculateMultiplier(opened, minesCount) {
  const safeCells = 25 - minesCount
  let multiplier = 1

  for (let i = 0; i < opened; i++) {
    multiplier *= safeCells / (safeCells - i)
  }

  return Number(multiplier.toFixed(2))
}

function initMines(io) {

  io.on("connection", (socket) => {

    socket.on("mines:start", async ({ wallet, amount, minesCount, mode }) => {

      const user = await User.findOne({ wallet })
      if (!user) return

      const balanceField = mode === "real" ? "realBalance" : "demoBalance"

      if (user[balanceField] < amount) {
        socket.emit("mines:error", "Недостаточно средств")
        return
      }

      user[balanceField] -= amount
      await user.save()

      const mines = generateMines(minesCount)

      activeGames[wallet] = {
        mines,
        amount,
        opened: 0,
        minesCount,
        mode,
        active: true
      }

      socket.emit("mines:started")
    })

    socket.on("mines:open", async ({ wallet, index }) => {

      const game = activeGames[wallet]
      if (!game || !game.active) return

      if (game.mines.includes(index)) {

        game.active = false

        const user = await User.findOne({ wallet })

        await Bet.create({
          userId: user._id,
          game: "mines",
          amount: game.amount,
          multiplier: 0,
          result: "lose",
          mode: game.mode
        })

        socket.emit("mines:lose", game.mines)
        return
      }

      game.opened += 1

      const multiplier = calculateMultiplier(game.opened, game.minesCount)

      socket.emit("mines:safe", { index, multiplier })
    })

    socket.on("mines:cashout", async ({ wallet }) => {

      const game = activeGames[wallet]
      if (!game || !game.active) return

      game.active = false

      const multiplier = calculateMultiplier(game.opened, game.minesCount)
      const win = game.amount * multiplier

      const user = await User.findOne({ wallet })
      const balanceField = game.mode === "real" ? "realBalance" : "demoBalance"

      user[balanceField] += win
      await user.save()

      await Bet.create({
        userId: user._id,
        game: "mines",
        amount: game.amount,
        multiplier,
        result: "win",
        mode: game.mode
      })

      socket.emit("mines:cashed", win)
    })

  })

}

module.exports = { initMines }
