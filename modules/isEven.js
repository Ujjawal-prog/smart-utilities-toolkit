/**
 * modules/isEven.js
 * ---------------------------------------------
 * A custom Node.js module that checks whether
 * a given number is even or odd.
 *
 * Demonstrates: module.exports
 * ---------------------------------------------
 */

function isEven(number) {
  if (typeof number !== "number" || isNaN(number)) {
    throw new Error("Please provide a valid number to isEven()");
  }
  return number % 2 === 0;
}

// Export the function so it can be reused in other files
module.exports = isEven;
