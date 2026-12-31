'use strict';

const levels = {
  easy: { maxNumber: 20, guesses: 5 },
  medium: { maxNumber: 100, guesses: 7 },
  hard: { maxNumber: 500, guesses: 8 },
};

// Each level keeps its own highscore
const highscores = { easy: 0, medium: 0, hard: 0 };

// These are set by startNewGame()
let level;
let maxNumber;
let secretNumber;
let score;

const displayMessage = function (message) {
  document.querySelector('.message').textContent = message;
};

// Lock the input and Check button when a game ends, unlock them for a new one
const setGameOver = function (isOver) {
  document.querySelector('.guess').disabled = isOver;
  document.querySelector('.check').disabled = isOver;
};

// Runs when the player clicks Check! or presses Enter
document.querySelector('.left').addEventListener('submit', function (e) {
  // Stop the browser from reloading the page
  e.preventDefault();

  const input = document.querySelector('.guess');
  const guess = Number(input.value);

  // Highlight the old guess so the next one replaces it
  input.select();

  // When there is no input
  if (input.value === '') {
    displayMessage('⛔️ No number!');

    // When the guess is out of range or not a whole number
  } else if (!Number.isInteger(guess) || guess < 1 || guess > maxNumber) {
    displayMessage(`⛔️ Whole numbers 1-${maxNumber}!`);

    // When player wins
  } else if (guess === secretNumber) {
    displayMessage('🎉 Correct Number!');
    document.querySelector('.number').textContent = secretNumber;
    document.querySelector('body').style.backgroundColor = '#60b347';
    document.querySelector('.number').style.width = '30rem';
    setGameOver(true);

    if (score > highscores[level]) {
      highscores[level] = score;
      document.querySelector('.highscore').textContent = score;
    }

    // When guess is wrong
  } else if (guess !== secretNumber) {
    if (score > 1) {
      displayMessage(guess > secretNumber ? '📈 Too high!' : '📉 Too low!');
      score--;
      document.querySelector('.score').textContent = score;
    } else {
      displayMessage('💥 You lost the game!');
      document.querySelector('.score').textContent = 0;
      document.querySelector('.number').textContent = secretNumber;
      document.querySelector('.number').style.width = '30rem';
      setGameOver(true);
    }
  }
});

const startNewGame = function () {
  level = document.querySelector('.level').value;
  maxNumber = levels[level].maxNumber;
  score = levels[level].guesses;
  secretNumber = Math.trunc(Math.random() * maxNumber) + 1;

  displayMessage('Start guessing...');
  document.querySelector('.between').textContent =
    `(1 to ${maxNumber} in ${score} guesses)`;
  document.querySelector('.score').textContent = score;
  document.querySelector('.highscore').textContent = highscores[level];
  document.querySelector('.number').textContent = '?';
  document.querySelector('.guess').value = '';
  document.querySelector('.guess').max = maxNumber;
  // Clear the winning styles so the page goes back to the ones in style.css
  document.querySelector('body').style.backgroundColor = '';
  document.querySelector('.number').style.width = '';
  setGameOver(false);
};

document.querySelector('.again').addEventListener('click', startNewGame);

// Changing the level starts a new game
document.querySelector('.level').addEventListener('change', startNewGame);

startNewGame();
