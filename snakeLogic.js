export const GRID_SIZE = 20;

export const DIRECTIONS = {
  UP: { x: 0, y: -1 },
  DOWN: { x: 0, y: 1 },
  LEFT: { x: -1, y: 0 },
  RIGHT: { x: 1, y: 0 },
};

const OPPOSITE = {
  UP: 'DOWN',
  DOWN: 'UP',
  LEFT: 'RIGHT',
  RIGHT: 'LEFT',
};

export function createInitialState(rng = Math.random) {
  const middle = Math.floor(GRID_SIZE / 2);
  const snake = [
    { x: middle, y: middle },
    { x: middle - 1, y: middle },
  ];

  return {
    snake,
    direction: 'RIGHT',
    pendingDirection: 'RIGHT',
    food: placeFood(snake, rng),
    score: 0,
    gameOver: false,
  };
}

export function setDirection(state, nextDirection) {
  if (!DIRECTIONS[nextDirection]) return;
  if (OPPOSITE[state.direction] === nextDirection) return;
  state.pendingDirection = nextDirection;
}

export function stepGame(state, rng = Math.random) {
  if (state.gameOver) return state;

  state.direction = state.pendingDirection;
  const move = DIRECTIONS[state.direction];
  const head = state.snake[0];
  const nextHead = { x: head.x + move.x, y: head.y + move.y };

  if (hitsBoundary(nextHead) || hitsSnake(nextHead, state.snake)) {
    state.gameOver = true;
    return state;
  }

  state.snake.unshift(nextHead);

  if (nextHead.x === state.food.x && nextHead.y === state.food.y) {
    state.score += 1;
    state.food = placeFood(state.snake, rng);
  } else {
    state.snake.pop();
  }

  return state;
}

function hitsBoundary(pos) {
  return pos.x < 0 || pos.y < 0 || pos.x >= GRID_SIZE || pos.y >= GRID_SIZE;
}

function hitsSnake(pos, snake) {
  return snake.some((segment) => segment.x === pos.x && segment.y === pos.y);
}

export function placeFood(snake, rng = Math.random) {
  const occupied = new Set(snake.map((segment) => `${segment.x}:${segment.y}`));
  const available = [];

  for (let y = 0; y < GRID_SIZE; y += 1) {
    for (let x = 0; x < GRID_SIZE; x += 1) {
      const key = `${x}:${y}`;
      if (!occupied.has(key)) {
        available.push({ x, y });
      }
    }
  }

  if (available.length === 0) {
    return snake[0];
  }

  const index = Math.floor(rng() * available.length);
  return available[index];
}
