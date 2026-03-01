import {
  GRID_SIZE,
  createInitialState,
  setDirection,
  stepGame,
} from './snakeLogic.js';

const grid = document.getElementById('grid');
const scoreEl = document.getElementById('score');
const statusEl = document.getElementById('status');
const restartBtn = document.getElementById('restart');
const mobileButtons = document.querySelectorAll('.mobile-controls [data-dir]');

const cells = [];
for (let i = 0; i < GRID_SIZE * GRID_SIZE; i += 1) {
  const cell = document.createElement('div');
  cell.className = 'cell';
  grid.appendChild(cell);
  cells.push(cell);
}

let state = createInitialState();
let intervalId = null;
const TICK_MS = 150;

function draw() {
  for (const cell of cells) {
    cell.className = 'cell';
  }

  for (const segment of state.snake) {
    const index = segment.y * GRID_SIZE + segment.x;
    cells[index].classList.add('snake');
  }

  const foodIndex = state.food.y * GRID_SIZE + state.food.x;
  cells[foodIndex].classList.add('food');

  scoreEl.textContent = String(state.score);

  if (state.gameOver) {
    statusEl.textContent = 'Game over. Press Restart.';
  } else {
    statusEl.textContent = 'Use arrow keys or WASD to play.';
  }
}

function tick() {
  stepGame(state);
  draw();

  if (state.gameOver && intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
}

function startGame() {
  if (intervalId) {
    clearInterval(intervalId);
  }

  state = createInitialState();
  draw();
  intervalId = setInterval(tick, TICK_MS);
}

const KEY_TO_DIRECTION = {
  ArrowUp: 'UP',
  ArrowDown: 'DOWN',
  ArrowLeft: 'LEFT',
  ArrowRight: 'RIGHT',
  w: 'UP',
  s: 'DOWN',
  a: 'LEFT',
  d: 'RIGHT',
};

window.addEventListener('keydown', (event) => {
  const dir = KEY_TO_DIRECTION[event.key];
  if (!dir) return;

  event.preventDefault();
  setDirection(state, dir);
});

for (const button of mobileButtons) {
  button.addEventListener('click', () => {
    setDirection(state, button.dataset.dir);
  });
}

restartBtn.addEventListener('click', startGame);

startGame();
