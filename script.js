// Create a node list of cells from the board
const nodeCells = document.querySelectorAll(".board__cell");
// console.log(nodeCells);

// Converts node list into an actual array to prevent any bugs further on in the logic
const cells = Array.from(nodeCells);
// console.log(cells[12]); logs middle cell
