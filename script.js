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

  // console.log(cells.indexOf(e.target));
  let cell = e.target;

  let index = cells.indexOf(e.target);
  // console.log(cell, index);
  const row = Math.floor(index / boardSize);
  // console.log(row);
  const col = index % boardSize;
  // console.log("index: ", index, "row: ", row, "col: ", col);

  // console.log("cell index: ", index);
  // Cells that should toggle when target cell is clicked
  const toggleTargets = [
    index,
    index - boardSize,
    index + boardSize,
    index - 1,
    index + 1,
  ];

  for (const target of toggleTargets) {
    // console.log(cells.length);
    const targetRow = Math.floor(target / boardSize);
    const targetCol = target % boardSize;
    // console.log(targetRow);

    // let target = cell[index]
    // e.target.classList.toggle("board__cell--on");
    if (target >= 0 && target < cells.length) {
      // row = Math.floor(index / boardSize)
      if (targetRow === row ||targetCol === col) {
        cells[target].classList.toggle("board__cell--on");
      }
    }
  }

  // e.target.classList.toggle("board__cell--on");
};

// Add handleToggleCell callbackfn to each cell in cells array
cells.forEach((cell) => {
  cell.addEventListener("click", handleToggleCell);
});
