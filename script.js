// Convert node list into an array for game logic
const nodeCells = document.querySelectorAll(".board__cell");
const cells = Array.from(nodeCells);
const movesDisplay = document.querySelector("#movesDisplay");
const newGameBtn = document.querySelector("#newGameBtn");

// Modal element and bootstrap modal instances
const winModalEl = document.querySelector("#gameWonModal");
const gameWonModal = new bootstrap.Modal(winModalEl);
const totalMovesPara = document.querySelector("#winModalMovesPara");

// Game state variables
let cellStates = [];
let moves = 0;
// Create flag to see if game is active to check interactivity
let gameActive = true;
const boardSize = 5;

/**
 * Logic to toggle states of clicked and adjacent cells.
 * @param {number} index - index of toggled cell
 * @param {number} size - size of game board
 * @param {boolean[]} statesArr - array containing the corresponding states of each cell
 */
const toggleCellState = (index, size, statesArr) => {
  const row = Math.floor(index / size);
  const col = index % size;

  const toggleTargets = [
    index,
    index - size,
    index + size,
    index - 1,
    index + 1,
  ];

  for (const target of toggleTargets) {
    const targetRow = Math.floor(target / size);
    const targetCol = target % size;

    if (target >= 0 && target < statesArr.length) {
      if (
        (targetRow === row && targetCol === col) ||
        (targetCol === col && Math.abs(targetRow - row) === 1) ||
        (targetRow === row && Math.abs(targetCol - col) === 1)
      ) {
        statesArr[target] = !statesArr[target];
      }
    }
  }
};

/**
 * A function that generates a new game board whenever the page is loaded, or user clicks
 * "new game". Each board generated is solvable.
 * @param {HTMLElement[]} cellsArr - array of cells from game board
 * @param {number} boardSize - size of game board
 * @param {number} randomClicks - number of random clicks to generate, defaults to 15
 * @returns {boolean[]} - array containing the corresponding states of each cell
 */
const generateSolvableBoard = (cellsArr, boardSize, randomClicks = 20) => {
  // Starts game with all lights off
  const statesArr = Array(cellsArr.length).fill(false);

  // Randomly clicks cells on board to then toggle its targets
  // This allows game to be solvable in a reversed-engineered way,
  // rather than just generating random states
  for (let i = 0; i < randomClicks; i++) {
    const randomIndex = Math.floor(Math.random() * cellsArr.length);
    toggleCellState(randomIndex, boardSize, statesArr);
  }

  cellsArr.forEach((cell, i) => {
    if (statesArr[i]) {
      cell.classList.add("board__cell--on");
    } else {
      cell.classList.remove("board__cell--on");
    }
  });

  return statesArr;
};

/**
 * Checks that all cells are off before alerting to the user that they have won.
 * Prevents further interaction once user has won game.
 * @returns {boolean} win - If user has won game or not
 */
const checkUserWins = () => {
  const win = cellStates.every((state) => state === false);
  if (win) {
    gameActive = false;
    totalMovesPara.innerText = `You won the game in ${moves} moves!`;
    gameWonModal.show();
  }
  return win;
};

/**
 * Increases moves for each user click on board, while updating the moves display.
 */
const movesCounter = () => {
  ++moves;
  movesDisplay.innerText = `Moves: ${moves}`;
};

/**
 * Toggles the "on/off" state of the cell that is clicked
 * and cells above, below, left and right, given that they are a valid target.
 * @param {} e Click event passed through to event listener
 */
const handleToggleCell = (e) => {
  if (!gameActive) return;
  // const boardSize = 5;

  const index = cells.indexOf(e.target);
  toggleCellState(index, boardSize, cellStates);

  // Sync DOM with state
  cells.forEach((cell, i) => {
    if (cellStates[i]) cell.classList.add("board__cell--on");
    else cell.classList.remove("board__cell--on");
  });

  movesCounter();
  checkUserWins();
};

cells.forEach((cell) => {
  cell.addEventListener("click", handleToggleCell);
});

/**
 * Resets all states when a new game is started, either when page is loaded or "new game"
 * button is clicked.
 */
const startGame = () => {
  moves = 0;
  movesDisplay.innerText = `Moves: ${moves}`;
  gameActive = true;
  cellStates = generateSolvableBoard(cells, boardSize, 5);
};

// Allow new game to be started when the button is clicked
newGameBtn.addEventListener("click", startGame);
// Initialises a new game on page load
startGame();
