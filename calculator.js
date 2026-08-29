/**
 * calculator.js
 * ---------------------------------------------
 * A simple CLI-based calculator using process.argv
 *
 * Usage:
 *   node calculator.js <operation> <num1> <num2>
 *
 * Examples:
 *   node calculator.js add 10 5
 *   node calculator.js subtract 10 5
 *   node calculator.js multiply 10 5
 *   node calculator.js divide 10 5
 * ---------------------------------------------
 */

// process.argv structure:
// [0] -> path to node executable
// [1] -> path to this script
// [2] -> operation
// [3] -> first number
// [4] -> second number

const args = process.argv;

const operation = args[2];
const num1 = parseFloat(args[3]);
const num2 = parseFloat(args[4]);

console.log("---------------------------------");
console.log("       CLI Calculator Tool        ");
console.log("---------------------------------");

// Validate inputs
if (!operation || isNaN(num1) || isNaN(num2)) {
  console.log("Invalid input!");
  console.log("Usage: node calculator.js <operation> <num1> <num2>");
  console.log("Operations supported: add, subtract, multiply, divide");
  process.exit(1);
}

let result;

switch (operation.toLowerCase()) {
  case "add":
    result = num1 + num2;
    break;

  case "subtract":
    result = num1 - num2;
    break;

  case "multiply":
    result = num1 * num2;
    break;

  case "divide":
    if (num2 === 0) {
      console.log("Error: Division by zero is not allowed.");
      process.exit(1);
    }
    result = num1 / num2;
    break;

  default:
    console.log(`Error: "${operation}" is not a valid operation.`);
    console.log("Supported operations: add, subtract, multiply, divide");
    process.exit(1);
}

console.log(`Operation: ${operation}`);
console.log(`Numbers: ${num1}, ${num2}`);
console.log(`Result: ${result}`);
console.log("---------------------------------");
