# Lights Out

Interactive web game of Lights Out made using JavaScript, HTML, SCSS and Bootstrap.

## Pseudocode

### What is happening in the game

- The user is presented with a 5x5 grid, displayed with a random number and pattern of "lights" that are on
- The goal of the user is to turn off **all** the lights on the grid, in the fewest number of moves possible
- When a square in the grid is clicked, it will toggle the "lights" directly above, below, to the left, to the right and also itself.
- So for example, the very centre square in the grid is _off_, clicking on it will turn that square _on_, as well as the square above, below, to the left and to the right of it.

### How the game will be built

- The game will be built using HTML, SCSS, Bootstrap and JavaScript.

#### HTML + Bootstrap

- Create a **div** which will have a "board" class
- Inside the "board" class, create a 5x5 grid using Bootstrap's _.row_ and _.col_ classes

```
    <div class="row row-cols-5">
        <!-- 25 .col divs, 1 for each square of the grid -->
        <div class="col cell"></div>
    </div>
```

- There will be a _"New Game"_ button to be able to reset the board without refreshing the page
- Below the board, there will be a display that counts the user's moves

#### SCSS

- Background-colour: white;
- "Off" squares colour: dark grey / black
  - This will be the default colour class for each square
- "On" squares colour: yellow; light bulb icon
  - This will be a `&--on` modifier that will be applied when toggling

Nice to have features but not part of the MVP:

- Transitions on click (fading colours into eachother for example)
- Dark mode

#### JavaScript

- Each "square" (column) in the grid will have an index that will be accessed for the logic, as essentially we are working with an array with 25 elements in it, indexed 0 -24

- [ ] Each cell will be assigned a **boolean** of either _true_ or _false_
  - _true_ means the light is **on**, _false_ means the light is **off**

Game start:

- [ ] Randomly set the boolean at each index to be either true or false
- [ ] When set to _true_, add the `&--on` modifier

Toggle logic:

- [ ] Create variable which stores size of board (`const size = 5` where 5 means a 5x5 grid)
- [ ] To get row of the square, use it's index
  - `const row = Math.floor(index / size)`
  - Takes the index number and divides by the size (eg 1/5 = 0.2), then rounds down using Math.Floor to get the row number
- [ ] Get the square's column by doing the modulo of the index over the size
  - `const col = index % size`
  - Eg, 1 % 5 = 0, so row 0 (as we are starting with index 0)
- [ ] Check which squares can be toggled (ie is the square on the edge of the grid?)
  - [ ] Check that the row number is above 0 to toggle lights above it
  - [ ] Check that the row number is less than 4 to toggle lights below it
  - [ ] Check that the col number is above 0 to toggle lights to the left
  - [ ] Check that the col number is less than 4 to toggle lights to the right
  - This can be done using an if/else statement
- [ ] Tell the code which squares can be toggled once edge cases have been checked
  - [ ] Toggle above = index - size
  - [ ] Toggle below = index + size
  - [ ] Toggle right = index + 1
  - [ ] Toggle left = index - 1
  - [ ] **Always** toggle the square that's clicked (index)
  - [ ] Change the state of the square - state = !state (false => true or true => false)
- [ ] Each click the user does increases the move counter by 1
- [ ] When all index's states are **false** (all lights are off), the user has won the game
- [ ] Alert to the user that they have won the game

Starting a new game:

- [ ] When the "New game" button is clicked, reset the board
- [ ] Reset the moves counter to 0
- [ ] Regenerate randomly each index's state (true/false)
- [ ] Make sure the `&--on` modifier is applied to squares with the **true** state

### Features

Features that the game will have, in order of importance:

- [ ] Game board of size 5x5
- [ ] New game button to restart the board
- [ ] A moves counter displayed below the game board
- [ ] A paragraph/modal which has the instructions on how the game works and how to play 
- [ ] A link that users can click to view the easiest solution for each board
          

Nice to have but NOT needed for MVP:

- [ ] A timer which starts when user makes the first click
- [ ] A dark mode for the website
- [ ] Animated transitions between on/off states of "lights"
- [ ] A favicon for the website
- [ ] A leaderboard for least moves used