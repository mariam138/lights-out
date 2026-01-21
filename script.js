// Create a node list of cells from the board
const nodeCells = document.querySelectorAll(".board__cell");
// console.log(nodeCells);

// Converts node list into an actual array to prevent any bugs further on in the logic
const cells = Array.from(nodeCells);
// console.log(cells[12]); logs middle cell

// handleClick for each cell in cells array
// const handleClick = () => {
//   console.log("click");
// };

// Add handleClick callbackfn to each cell in cells array
// cells.forEach((cell) => {
//   cell.addEventListener("click", handleClick);
// });
