# Guess My Number Game

This is a browser-based guessing game where the player tries to guess a randomly generated number between 1 and 20. The game provides instant feedback, tracks the player’s score, and saves the highest score achieved during the session.

This project focuses on JavaScript fundamentals, DOM manipulation, and clean UI layout using HTML and CSS.

## Features

* Random number generation between 1 and 20
* Real-time feedback for guesses (too high, too low, correct)
* Score tracking with decrementing points per incorrect guess
* Highscore tracking for the session
* Reset functionality with the Again! button
* Clean and readable UI with clear visual hierarchy

## Technologies Used

* HTML5 – semantic structure and layout
* CSS3 – styling, spacing, layout, and visual feedback
* JavaScript (ES6) – game logic, state management, and DOM manipulation
* Google Fonts – retro-style typography for enhanced UI feel

## How the Game Works

1. The game randomly selects a secret number between 1 and 20
2. The player enters a guess and clicks Check!
3. Feedback is displayed:
    * Too high
    * Too low
    * Correct number
4. Score starts at 20 and each incorrect guess reduces the score by 1
5. The game ends when:
    * The player guesses the correct number, or
    * The score reaches 0
6. The Again! button resets the game state without refreshing the page

## Key Concepts Practiced

* DOM selection and manipulation
* Event listeners and user interactions
* Conditional logic and control flow
* Functions and code reuse
* CSS spacing and layout refinement
* UI feedback based on application state

## Demo

Open the `index.html` file in your browser and start guessing a number between 1 and 20.
The game provides real-time feedback and tracks your score and highscore.
