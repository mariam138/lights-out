# Lights Out

Interactive web game of Lights Out, based on the electronic game released by Tiger Electronics in 1995. Click [here](https://mariam138.github.io/lights-out/) to play!

## Pseudocode

### What is happening in the game

- The user is presented with a 5x5 grid, displayed with a random number and pattern of "lights" that are on
- The goal of the user is to turn off **all** the lights on the grid, in the fewest number of moves possible
- When a cell in the grid is clicked, it will toggle the "lights" directly above, below, to the left, to the right and also itself.
- So for example, the very centre cell in the grid is _off_, clicking on it will turn that cell _on_, as well as the cell above, below, to the left and to the right of it.

### How the game will be built

- The game will be built using HTML, SCSS, Bootstrap and JavaScript.

#### HTML + Bootstrap

- Create a **div** which will have a "board" class
- Inside the "board" class, create a 5x5 grid using Bootstrap's _.row_ and _.col_ classes

```
    <div class="row row-cols-5">
        <!-- 25 .col divs, 1 for each cell of the grid -->
        <div class="col cell"></div>
    </div>
```

- There will be a _"New Game"_ button to be able to reset the board without refreshing the page
- Below the board, there will be a display that counts the user's moves

#### SCSS

- Background-colour: white;
- "Off" cells colour: dark grey / black
  - This will be the default colour class for each cell
- "On" cells colour: yellow; light bulb icon
  - This will be a `&--on` modifier that will be applied when toggling

#### JavaScript

- Each "cell" (column) in the grid will have an index that will be accessed for the logic, as essentially we are working with an array with 25 elements in it, indexed 0 -24

- [x] Each cell will be assigned a **boolean** of either _true_ or _false_
  - _true_ means the light is **on**, _false_ means the light is **off**

Game start:

- [x] Randomly set the boolean at each index to be either true or false
- [x] When set to _true_, add the `&--on` modifier

Toggle logic:

- [x] Create variable which stores size of board (`const size = 5` where 5 means a 5x5 grid)
- [x] List targets of cells that could be toggled
  - [x] `targets = [index, index - size, index + size, index - 1, index + 1]`
- [x] Loop over list of targets and check that the targets are valid before toggling
  - [x] for each target in targets:
        if target >= 0 AND target < totalCells:
        toggle target
    - Invalid targets are ignored, ensures targets are not out of bounds (ie top and bottom rows)
  - [x] Get the cell's column number by doing the modulo of the index over the size
  - `const col = index % size`
  - Eg, 1 % 5 = 0, so row 0 (as we are starting with index 0)
    - [x] Check that target is valid and:
      - [x] col of target is > 0 OR col < 4
      - Ignores invalid targets that would wrap around rows

- [x] Each click the user does increases the move counter by 1
- [x] After each move, check if all cell states are **false** (all lights are off)
- [x] If yes, display a win message
  - [x] and stop further interactions

Starting a new game:

- [x] When the "New game" button is clicked, reset the board
- [x] Reset the moves counter to 0
- [x] Regenerate randomly each index's state (true/false)
- [x] Make sure the `&--on` modifier is applied to cells with the **true** state

### Features

Features that the game will have, in order of importance:

- [x] Game board of size 5x5
- [x] New game button to restart the board
- [x] A moves counter displayed above the game board
- [x] A paragraph/modal which has the instructions on how the game works and how to play
- [x] A link that users can click to view an easy way to solve the board

Nice to have but NOT needed for MVP:

- [x] Initialise all boards to be solvable (currently not every board can be solved)
- [ ] A timer which starts when user makes the first click
- [ ] A dark mode for the website
- [ ] A hard/easy mode of game (9x9/3x3 grids)
- [ ] Animated transitions between on/off states of "lights"
- [ ] A favicon for the website
- [ ] A leaderboard for least moves used

## Code Adaptations

- Generating random booleans is adapted from [this post](https://www.30secondsofcode.org/js/s/random-boolean/) on **30secondsofcode**
- Generating solvable boards code is adapted from [this](https://www.youtube.com/watch?v=ir6eVH5YzoU) YouTube video by **Let's Code Physics**
