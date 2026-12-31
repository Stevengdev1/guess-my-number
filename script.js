'use strict';

const levels = {
  easy: { maxNumber: 20, guesses: 5, showRange: true },
  medium: { maxNumber: 100, guesses: 7, showRange: true },
  hard: { maxNumber: 500, guesses: 8, showRange: false },
};

// Each level keeps its own highscore
const highscores = { easy: 0, medium: 0, hard: 0 };

// These are set by startNewGame()
let level;
let maxNumber;
let secretNumber;
let score;
// The lowest and highest numbers the secret could still be
let lowest;
let highest;

const displayMessage = function (message) {
  document.querySelector('.message').textContent = message;
};

// Lock the input and Check button when a game ends, unlock them for a new one
const setGameOver = function (isOver) {
  document.querySelector('.guess').disabled = isOver;
  document.querySelector('.check').disabled = isOver;
};

// Move and resize the bar to cover only the numbers still possible
const updateRange = function () {
  const fill = document.querySelector('.range-fill');
  fill.style.left = `${((lowest - 1) / maxNumber) * 100}%`;
  fill.style.width = `${((highest - lowest + 1) / maxNumber) * 100}%`;
  document.querySelector('.range-text').textContent =
    lowest === highest
      ? `Still possible: ${lowest}`
      : `Still possible: ${lowest}-${highest}`;
};

const addToHistory = function (guess, result) {
  const item = document.createElement('li');
  item.textContent = `${guess} ${result}`;
  document.querySelector('.history').append(item);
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
    addToHistory(guess, '✓');
    lowest = guess;
    highest = guess;
    updateRange();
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
    if (guess > secretNumber) {
      addToHistory(guess, 'high');
      highest = Math.min(highest, guess - 1);
    } else {
      addToHistory(guess, 'low');
      lowest = Math.max(lowest, guess + 1);
    }
    updateRange();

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
  lowest = 1;
  highest = maxNumber;

  displayMessage('Start guessing...');
  document.querySelector('.between').textContent =
    `(1 to ${maxNumber} in ${score} guesses)`;
  document.querySelector('.score').textContent = score;
  document.querySelector('.highscore').textContent = highscores[level];
  document.querySelector('.number').textContent = '?';
  document.querySelector('.guess').value = '';
  document.querySelector('.guess').max = maxNumber;
  document.querySelector('.history').textContent = '';
  document.querySelector('.range').hidden = !levels[level].showRange;
  updateRange();
  // Clear the winning styles so the page goes back to the ones in style.css
  document.querySelector('body').style.backgroundColor = '';
  document.querySelector('.number').style.width = '';
  setGameOver(false);
};

document.querySelector('.again').addEventListener('click', startNewGame);

// Changing the level starts a new game
document.querySelector('.level').addEventListener('change', startNewGame);

startNewGame();
