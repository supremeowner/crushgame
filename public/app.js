setTimeout(() => {
  document.getElementById("splash").style.display = "none"
  document.getElementById("app").classList.remove("hidden")
}, 2000)

function openScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"))
  document.getElementById(id).classList.add("active")

  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"))
  event.target.classList.add("active")
}

function openCrash() {
  openScreen("crashScreen")
}

function openMines() {
  openScreen("minesScreen")
}

function notifyDev() {
  alert("Биг брр")
}

// mines grid generate
const grid = document.querySelector(".mines-grid")
for (let i = 0; i < 25; i++) {
  const cell = document.createElement("div")
  cell.onclick = () => cell.style.background = "#4f46e5"
  grid.appendChild(cell)
}
