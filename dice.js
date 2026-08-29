/**
 * dice.js
 * ---------------------------------------------
 * A random dice generator (1-6) using Node's core
 * 'crypto' module for secure randomness.
 *
 * Usage:
 *   node dice.js          -> rolls the dice once
 *   node dice.js 5        -> rolls the dice 5 times
 * ---------------------------------------------
 */

const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const logger = require("./modules/logger");

const historyFile = path.join(__dirname, "diceHistory.txt");

/**
 * Generates a cryptographically secure random integer
 * between 1 and 6 (inclusive) using crypto.randomInt().
 */
function rollDice() {
  return crypto.randomInt(1, 7); // 7 is exclusive, so range is 1-6
}

// Number of rolls comes from CLI argument, default = 1
const rolls = parseInt(process.argv[2]) || 1;

logger.info(`Rolling the dice ${rolls} time(s)...`);

const results = [];

for (let i = 1; i <= rolls; i++) {
  const value = rollDice();
  results.push(value);
  console.log(`Roll ${i}: Dice Rolled: ${value}`);
}

// Bonus: store dice roll history in a text file
const logEntry = `[${new Date().toISOString()}] Rolls: ${results.join(", ")}\n`;
fs.appendFile(historyFile, logEntry, (err) => {
  if (err) {
    logger.error(`Could not save dice history: ${err.message}`);
    return;
  }
  logger.success("Dice roll history saved to diceHistory.txt");
});
