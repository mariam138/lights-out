# Lights Out
Interactive web game of Lights Out made using TypeScript, HTML and SCSS.

## Pseudocode

### What is happening in the game

- The user is presented with a 5x5 grid, displayed with a random number and pattern of "lights" that are on
- The goal of the user is to turn off **all** the lights on the grid, in the fewest number of moves possible
- When a square in the grid is clicked, it will toggle the "lights" directly above, below, to the left, to the right and also itself. 
- So for example, the very centre square in the grid is *off*, clicking on it will turn that square *on*, as well as the square above, below, to the left and to the right of it. 

