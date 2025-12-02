/**
 * Game logic for Rock-Paper-Scissors
 */

export const GESTURES = {
  ROCK: 'rock',
  PAPER: 'paper',
  SCISSORS: 'scissors',
};

export const RESULTS = {
  WIN: 'win',
  LOSE: 'lose',
  DRAW: 'draw',
};

/**
 * Get a random gesture for the computer opponent
 */
export function getComputerMove() {
  const moves = [GESTURES.ROCK, GESTURES.PAPER, GESTURES.SCISSORS];
  return moves[Math.floor(Math.random() * moves.length)];
}

/**
 * Determine the winner of a round
 * @param {string} playerMove - Player's gesture
 * @param {string} computerMove - Computer's gesture
 * @returns {string} - Result: 'win', 'lose', or 'draw'
 */
export function determineWinner(playerMove, computerMove) {
  if (playerMove === computerMove) {
    return RESULTS.DRAW;
  }

  const winConditions = {
    [GESTURES.ROCK]: GESTURES.SCISSORS,
    [GESTURES.PAPER]: GESTURES.ROCK,
    [GESTURES.SCISSORS]: GESTURES.PAPER,
  };

  if (winConditions[playerMove] === computerMove) {
    return RESULTS.WIN;
  }

  return RESULTS.LOSE;
}

/**
 * Get emoji for a gesture
 */
export function getGestureEmoji(gesture) {
  const emojis = {
    [GESTURES.ROCK]: '✊',
    [GESTURES.PAPER]: '✋',
    [GESTURES.SCISSORS]: '✌️',
  };
  return emojis[gesture] || '❓';
}

/**
 * Get display name for a gesture
 */
export function getGestureName(gesture) {
  return gesture ? gesture.charAt(0).toUpperCase() + gesture.slice(1) : '';
}

