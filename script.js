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

// // handleClick for each cell in cells array
// const handleClick = (e) => {

//   console.log("click");
//   console.log(e.target);

// };

const handleToggleCell = (e) => {
  console.log("click");
  e.target.classList.toggle("board__cell--on");
};

// Add handleClick callbackfn to each cell in cells array
cells.forEach((cell) => {
  cell.addEventListener("click", handleToggleCell);
});
