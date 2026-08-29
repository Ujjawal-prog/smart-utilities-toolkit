/**
 * modules/logger.js
 * ---------------------------------------------
 * A custom logging module that prints timestamped,
 * color-coded messages to the terminal.
 *
 * Demonstrates: module.exports with multiple functions
 * Bonus: ANSI colors + timestamp logs
 * ---------------------------------------------
 */

// ANSI escape codes for colored terminal output (Bonus Challenge)
const COLORS = {
  reset: "\x1b[0m",
  green: "\x1b[32m",
  red: "\x1b[31m",
  yellow: "\x1b[33m",
  cyan: "\x1b[36m",
};

function getTimestamp() {
  return new Date().toISOString();
}

function info(message) {
  console.log(`${COLORS.cyan}[INFO]${COLORS.reset} [${getTimestamp()}] ${message}`);
}

function success(message) {
  console.log(`${COLORS.green}[SUCCESS]${COLORS.reset} [${getTimestamp()}] ${message}`);
}

function error(message) {
  console.log(`${COLORS.red}[ERROR]${COLORS.reset} [${getTimestamp()}] ${message}`);
}

function warn(message) {
  console.log(`${COLORS.yellow}[WARN]${COLORS.reset} [${getTimestamp()}] ${message}`);
}

// Export multiple functions as an object
module.exports = { info, success, error, warn };
