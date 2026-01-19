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
        <div class="col"></div>
    </div>
```

- There will be a *"New Game"* button to be able to reset the board without refreshing the page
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

 - 