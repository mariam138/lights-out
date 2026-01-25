const nodeCells = document.querySelectorAll(".board__cell");

// Converts node list into an actual array to prevent any bugs further on in the logic
const cells = Array.from(nodeCells);

// Get moves display div
const movesDisplay = document.querySelector("#movesDisplay");
// console.log(movesDisplay);

// Get new game btn
const newGameBtn = document.querySelector("#newGameBtn");

/**
 * Initialises the game board by assigning each cell a random boolean state.
 * Value true represents an "on" cell and applies "board__cell--on" class to
 * the corresponding DOM element.
 * @param {HTMLElement[]} cellsArr Array of cell DOM elements
 * @returns {boolean[]} Array of boolean cell states aligned by index with cellsArr
 */
const assignCellBoolean = (cellsArr) => {
  const cellStatesArr = [];
  for (let i = 0; i < cellsArr.length; i++) {
    cellStatesArr[i] = Math.random() >= 0.5;
    if (cellStatesArr[i] === true) {
      cellsArr[i].classList.add("board__cell--on");
    } else if (cellStatesArr[i] === false) {
      cellsArr[i].classList.remove("board__cell--on");
    }
  }

  return cellStatesArr;
};

// Function to increase move counter when clicked
// Initialise moves = 0
// Call function inside handleToggleCell

/**
 * Checks that all cells are off before alerting to the user that they have won.
 * @param {} e Click event passed through to event listener
 */
const checkUserWins = () => {
  const win = cellStates.every((state) => state === false);
  if (win) {
    alert("WINNER!!!!!!!!");
  }
};

// let moves = 0;

// Increase moves
const movesCounter = () => {
  ++moves;
  console.log("moves", moves);

  movesDisplay.innerText = `Moves: ${moves}`;
};

/**
 * Toggles the "on/off" state of the cell that is clicked
 * and cells above, below, left and right, given that they are a valid target.
 * @param {} e Click event passed through to event listener
 */
const handleToggleCell = (e) => {
  const boardSize = 5;

  const index = cells.indexOf(e.target);
  const row = Math.floor(index / boardSize);
  const col = index % boardSize;

  const toggleTargets = [
    index,
    index - boardSize,
    index + boardSize,
    index - 1,
    index + 1,
  ];

  for (const target of toggleTargets) {
    const targetRow = Math.floor(target / boardSize);
    const targetCol = target % boardSize;

    if (target >= 0 && target < cells.length) {
      if (
        (targetRow === row && targetCol === col) ||
        (targetCol === col && Math.abs(targetRow - row) === 1) ||
        (targetRow === row && Math.abs(targetCol - col) === 1)
      ) {
        cellStates[target] = !cellStates[target];
        cells[target].classList.toggle("board__cell--on");
      }
    }
  }

  movesCounter();
  checkUserWins();
};

// Assign cellStates
const cellStates = assignCellBoolean(cells);
let moves = 0;

// Add event listener to cells only once
cells.forEach((cell) => {
  cell.addEventListener("click", handleToggleCell);
});
// Function which starts game
const startGame = () => {
  moves = 0;
  movesDisplay.innerText = `Moves: ${moves}`;
  cellStates = assignCellBoolean(cells);
};

newGameBtn.addEventListener("click", startGame);
