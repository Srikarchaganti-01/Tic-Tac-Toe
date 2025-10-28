const cells = document.querySelectorAll("[data-cell]");
const msg = document.getElementById("msg");
const resetBtn = document.getElementById("resetbtn");
const startBtn = document.getElementById("startbtn");
const nameBox = document.getElementById("name-in");
const gameBox = document.getElementById("game-area");
const px = document.getElementById("px");
const po = document.getElementById("po");

let current = "X";
let gameOn = false;
let nameX = "Player X";
let nameO = "Player O";

const winCombo = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

startBtn.onclick = () => {
  nameX = px.value.trim() || "Player X";
  nameO = po.value.trim() || "Player O";
  nameBox.classList.add("hidden");
  gameBox.classList.remove("hidden");
  startGame();
};
function startGame() {
  gameOn = true;
  current = "X";
  msg.textContent = `${nameX}'s Turn`;
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("x", "o");
    cell.onclick = () => makeMove(cell);
  });
}
function makeMove(cell) {
  if (!gameOn || cell.textContent) return;

  cell.textContent = current;
  cell.classList.add(current.toLowerCase());

  if (checkWin()) {
    msg.textContent = (current === "X" ? nameX : nameO) + " Wins!";
    gameOn = false;
  } else if ([...cells].every(c => c.textContent)) {
    msg.textContent = "Draw!";
    gameOn = false;
  } else {
    current = current === "X" ? "O" : "X";
    msg.textContent = current === "X" ? `${nameX}'s Turn` : `${nameO}'s Turn`;
  }
}

function checkWin() {

  for (let i = 0; i < winCombo.length; i++) {
    const combo = winCombo[i];     
    const a = combo[0];
    const b = combo[1];
    const c = combo[2];

    const valA = cells[a].textContent;
    const valB = cells[b].textContent;
    const valC = cells[c].textContent;

    if (valA === "" || valB === "" || valC === "") {
      continue;
    }
    if (valA === valB && valB === valC) {
      return true;
    }
  }
  return false;
}
// resetBtn.onclick = () => {
//   console.log("You clicked!");
//   startGame();
// };
resetBtn.onclick = startGame;
