const nodeCells = document.querySelectorAll(".board__cell");
// console.log(nodeCells);

// Converts node list into an actual array to prevent any bugs further on in the logic
const cells = Array.from(nodeCells);
// console.log(cells[12]);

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
    }
  }

  return cellStatesArr;
};

assignCellBoolean(cells);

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
        cells[target].classList.toggle("board__cell--on");
      }
    }
  }
};

// Add handleToggleCell callbackfn to each cell in cells array
cells.forEach((cell) => {
  cell.addEventListener("click", handleToggleCell);
});
