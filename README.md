# Smart Utility Toolkit

**Course:** Web Dev III (Node.js & Express Backend)
**Lab Assignment 1** — Unit 1 (Node.js Core Modules)

A collection of small Node.js command-line and server utilities built using
only **built-in core modules** (`process`, `http`, `fs`, `crypto`) — no
external npm packages or frameworks.

## Project Structure

```
smart-utility-toolkit/
├── calculator.js       # CLI calculator using process.argv
├── app.js               # Demonstrates custom module reuse
├── server.js             # HTTP server with multiple routes
├── fileManager.js       # CRUD file operations using fs
├── dice.js               # Random dice generator using crypto
├── test.txt               # File used by fileManager.js
├── modules/
│   ├── isEven.js          # Custom module: checks even/odd
│   └── logger.js          # Custom module: timestamped colored logs
└── README.md
```

## 1. CLI Calculator

```bash
node calculator.js add 10 5
node calculator.js subtract 10 5
node calculator.js multiply 10 5
node calculator.js divide 10 5
```

Invalid operations or missing numbers are handled gracefully with an
error message.

## 2. Custom Modules (isEven & logger)

`modules/isEven.js` exports a function that checks whether a number is
even, and `modules/logger.js` exports timestamped/colored logging
helpers (`info`, `success`, `error`, `warn`). Both are imported and
reused in `app.js`, `server.js`, `fileManager.js`, and `dice.js` via
`require()`.

Run the demo:

```bash
node app.js
```

## 3. HTTP Server

```bash
node server.js
```

Then visit in your browser (or test with Postman):

| Route      | Response            |
|------------|----------------------|
| `/`        | Welcome to Node Server |
| `/about`   | About Page            |
| `/contact` | Contact Page          |
| anything else | 404 - Page Not Found |

## 4. File Manager (CRUD with fs)

```bash
node fileManager.js
```

This will, in order:
1. Create `test.txt` with initial content
2. Read and print its content
3. Append/update the content
4. Read and print the updated content
5. Delete the file
6. Demonstrate graceful handling of a missing file read

## 5. Dice Generator (crypto)

```bash
node dice.js        # rolls once
node dice.js 5       # rolls 5 times
```

Uses `crypto.randomInt(1, 7)` for secure randomness. Roll history is
appended to `diceHistory.txt` (bonus challenge).

## Bonus Challenges Implemented

- ✅ Colored terminal output via ANSI escape codes (`logger.js`)
- ✅ Timestamp logs in the logger module
- ✅ Calculator supports add, subtract, multiply, and divide
- ✅ Dice roll history stored in a text file (`diceHistory.txt`)

## Notes

- No external npm packages, Express, or database used — only Node.js
  core modules, as required by the assignment restrictions.
- Each script can be run independently with `node <filename>.js`.
