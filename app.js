/**
 * app.js
 * ---------------------------------------------
 * Demonstrates module reusability.
 * Imports and uses the custom isEven and logger
 * modules created in the /modules folder.
 *
 * Usage:
 *   node app.js
 * ---------------------------------------------
 */

// Import custom modules using require()
const isEven = require("./modules/isEven");
const logger = require("./modules/logger");

logger.info("Starting app.js — demonstrating custom module reuse");

const numbersToTest = [4, 7, 10, 15, 22, 33];

numbersToTest.forEach((num) => {
  const result = isEven(num) ? "Even" : "Odd";
  logger.success(`${num} is ${result}`);
});

// Demonstrate error handling of the module
try {
  isEven("not-a-number");
} catch (err) {
  logger.error(err.message);
}

logger.info("Finished running app.js");
