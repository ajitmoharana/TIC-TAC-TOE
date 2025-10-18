const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("resetBtn");

let board = ["", "", "", "", "", "", "", "", ""];
let player = "X"; // human
let ai = "O";     // computer
let running = true;

const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

cells.forEach(cell => cell.addEventListener("click", cellClicked));
resetBtn.addEventListener("click", resetGame);

function cellClicked() {
  const index = this.getAttribute("data-index");

  if (board[index] !== "" || !running) return;

  makeMove(index, player);
  if (checkWinner(player)) {
    endGame(`🎉 You Win!`);
    return;
  }

  if (!board.includes("")) {
    endGame("😅 It's a Draw!");
    return;
  }

  statusText.textContent = "Computer's turn...";
  setTimeout(() => {
    aiMove();
  }, 500);
}

function makeMove(index, symbol) {
  board[index] = symbol;
  cells[index].textContent = symbol;
  cells[index].style.color = symbol === "X" ? "#00c8ff" : "#ff4f4f";
}

function aiMove() {
  if (!running) return;

  // Try to win
  let move = findBestMove(ai);
  if (move === null) move = findBestMove(player); // block player
  if (move === null) move = randomMove(); // random fallback

  makeMove(move, ai);

  if (checkWinner(ai)) {
    endGame(`🤖 Computer Wins!`);
    return;
  }

  if (!board.includes("")) {
    endGame("😅 It's a Draw!");
    return;
  }

  statusText.textContent = "Your turn (X)";
}

function findBestMove(symbol) {
  for (let [a, b, c] of winPatterns) {
    const line = [board[a], board[b], board[c]];
    if (line.filter(x => x === symbol).length === 2 && line.includes("")) {
      return [a, b, c][line.indexOf("")];
    }
  }
  return null;
}

function randomMove() {
  const empty = board.map((v, i) => (v === "" ? i : null)).filter(v => v !== null);
  return empty[Math.floor(Math.random() * empty.length)];
}

function checkWinner(symbol) {
  return winPatterns.some(pattern =>
    pattern.every(i => board[i] === symbol)
  );
}

function endGame(message) {
  statusText.textContent = message;
  running = false;
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  running = true;
  statusText.textContent = "Your turn (X)";
  cells.forEach(cell => {
    cell.textContent = "";
    cell.style.background = "#333";
  });
}
