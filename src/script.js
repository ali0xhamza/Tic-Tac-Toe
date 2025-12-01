const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const restartBtn = document.getElementById('restart');
const scoreXEl = document.getElementById('scoreX');
const scoreOEl = document.getElementById('scoreO');

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let running = true;
let scoreX = 0;
let scoreO = 0;

const winningConditions = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

// Sounds
const moveSound = new Audio('sounds/move.mp3');
const winSound = new Audio('sounds/win.mp3');

function updateStatus() {
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function updateScore() {
  scoreXEl.textContent = scoreX;
  scoreOEl.textContent = scoreO;
}

function checkWinner() {
  let roundWon = false;
  let winCombo = [];

  for (let i = 0; i < winningConditions.length; i++) {
    const [a, b, c] = winningConditions[i];
    if (board[a] === "" || board[b] === "" || board[c] === "") continue;
    if (board[a] === board[b] && board[b] === board[c]) {
      roundWon = true;
      winCombo = [a, b, c];
      break;
    }
  }

  if (roundWon) {
    statusText.textContent = `Player ${currentPlayer} wins!`;
    winCombo.forEach(i => cells[i].classList.add('win'));
    confetti({ particleCount: 200, spread: 100, origin: { y: 0.6 } });
    winSound.play();
    running = false;

    currentPlayer === "X" ? scoreX++ : scoreO++;
    updateScore();
    return;
  }

  if (!board.includes("")) {
    statusText.textContent = "It's a draw!";
    running = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  updateStatus();
}

function cellClicked() {
  const index = this.getAttribute('data-index');

  if (board[index] !== "" || !running) return;

  board[index] = currentPlayer;
  this.textContent = currentPlayer;
  this.classList.add(currentPlayer.toLowerCase());
  moveSound.play();
  checkWinner();
}

function restartGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  running = true;
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove('x', 'o', 'win');
  });
  updateStatus();
}

cells.forEach(cell => cell.addEventListener('click', cellClicked));
restartBtn.addEventListener('click', restartGame);

updateStatus();
updateScore();
