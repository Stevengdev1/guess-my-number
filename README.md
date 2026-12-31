# Guess My Number

A browser-based guessing game with three difficulty levels. After every game, it compares your result with a perfect player that uses binary search.

Built with plain HTML, CSS, and JavaScript, with no frameworks or build tools.

## Features

* Three difficulty levels, each with a limited number of guesses
* "Too high" and "too low" hints after each guess
* A history of every guess in the current game
* A bar that shrinks to the numbers still possible (Easy and Medium only)
* A comparison with the perfect player at the end of each game
* A highscore and win streak for each level, saved between visits
* Guesses that are not whole numbers in range are rejected without costing a turn
* Submit with the Check! button or the Enter key
* Responsive layout for phones, tablets, and desktops

## Difficulty Levels

| Level  | Range    | Guesses | Range bar |
| ------ | -------- | ------- | --------- |
| Easy   | 1 to 20  | 5       | Yes       |
| Medium | 1 to 100 | 7       | Yes       |
| Hard   | 1 to 500 | 8       | No        |

Perfect play always wins on Easy and Medium. On Hard it finds 255 of the 500 numbers in time, so winning also takes some luck.

## How to Play

1. Pick a level. Changing the level starts a new game.
2. Type a number and press Enter or click Check!
3. Use the hints to narrow down the secret number.
4. Your score is the number of guesses you have left. Each wrong guess costs 1 point.
5. Click Again! to start a new game. Quitting after a wrong guess counts as a loss and ends your streak.

## The Perfect Player

The perfect player always guesses the middle of the numbers that are left. This is a binary search: each guess rules out about half of the remaining numbers, so it never needs more than 5 guesses on Easy, 7 on Medium, or 9 on Hard.

The `countPerfectGuesses` function in `script.js` counts how many guesses this strategy needs for the secret number. A lucky player can still beat it.

## Technologies Used

* HTML5
* CSS3: Flexbox, media queries, and transitions
* JavaScript (ES6+): DOM events, game state, and `localStorage`
* Google Fonts: Press Start 2P

## Run It Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/Stevengdev1/guess-my-number.git
   ```

2. Open `index.html` in your browser. There is nothing to install.

## Known Limitations

* Highscores and streaks are saved only in the browser you play in.
* Refreshing the page in the middle of a game does not end a win streak.

## Credits

This project started as an exercise in Jonas Schmedtmann's JavaScript course, which provided the original design and the basic 1 to 20 game.

Added beyond the course version: difficulty levels, input checks, guess history, the range bar, the perfect player comparison, saved highscores and win streaks, and the responsive layout.
