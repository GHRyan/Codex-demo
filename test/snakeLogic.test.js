import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GRID_SIZE,
  createInitialState,
  setDirection,
  stepGame,
  placeFood,
} from '../snakeLogic.js';

test('snake moves one cell per tick in direction', () => {
  const state = createInitialState(() => 0);
  const start = { ...state.snake[0] };

  stepGame(state, () => 0);

  assert.deepEqual(state.snake[0], { x: start.x + 1, y: start.y });
});

test('snake grows and score increments when eating food', () => {
  const state = createInitialState(() => 0);
  const head = state.snake[0];
  state.food = { x: head.x + 1, y: head.y };
  const beforeLength = state.snake.length;

  stepGame(state, () => 0);

  assert.equal(state.score, 1);
  assert.equal(state.snake.length, beforeLength + 1);
});

test('snake cannot reverse direction instantly', () => {
  const state = createInitialState(() => 0);
  setDirection(state, 'LEFT');

  stepGame(state, () => 0);

  assert.equal(state.direction, 'RIGHT');
});

test('game over when snake hits boundary', () => {
  const state = createInitialState(() => 0);
  state.snake = [{ x: GRID_SIZE - 1, y: 0 }];
  state.direction = 'RIGHT';
  state.pendingDirection = 'RIGHT';

  stepGame(state, () => 0);

  assert.equal(state.gameOver, true);
});

test('food placement avoids snake body', () => {
  const snake = [
    { x: 0, y: 0 },
    { x: 1, y: 0 },
  ];

  const food = placeFood(snake, () => 0);

  assert.notDeepEqual(food, { x: 0, y: 0 });
  assert.notDeepEqual(food, { x: 1, y: 0 });
});
