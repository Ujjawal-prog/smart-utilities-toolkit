/**
 * fileManager.js
 * ---------------------------------------------
 * Implements CRUD (Create, Read, Update, Delete)
 * file operations using Node's core 'fs' module.
 *
 * Usage:
 *   node fileManager.js
 * ---------------------------------------------
 */

const fs = require("fs");
const path = require("path");
const logger = require("./modules/logger");

const filePath = path.join(__dirname, "test.txt");

// ---------- CREATE FILE ----------
function createFile() {
  logger.info("Creating File...");
  fs.writeFile(filePath, "Hello Node.js", (err) => {
    if (err) {
      logger.error(`Failed to create file: ${err.message}`);
      return;
    }
    logger.success("File Created");
    readFile();
  });
}

// ---------- READ FILE ----------
function readFile() {
  logger.info("Reading File");
  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
      logger.error(`Failed to read file: ${err.message}`);
      return;
    }
    console.log(data);
    updateFile();
  });
}

// ---------- UPDATE FILE (append) ----------
function updateFile() {
  fs.appendFile(filePath, "\nLearning FS Module", (err) => {
    if (err) {
      logger.error(`Failed to update file: ${err.message}`);
      return;
    }
    logger.success("File Updated");

    // Read again to show updated content
    fs.readFile(filePath, "utf8", (err, data) => {
      if (err) {
        logger.error(`Failed to read updated file: ${err.message}`);
        return;
      }
      console.log(data);
      deleteFile();
    });
  });
}

// ---------- DELETE FILE ----------
function deleteFile() {
  fs.unlink(filePath, (err) => {
    if (err) {
      logger.error(`Failed to delete file: ${err.message}`);
      return;
    }
    logger.success("File Deleted");
  });
}

// Handle missing file gracefully when trying to read a non-existent file
function readMissingFileDemo() {
  fs.readFile("doesNotExist.txt", "utf8", (err, data) => {
    if (err) {
      logger.warn(`Handled gracefully: ${err.message}`);
      return;
    }
    console.log(data);
  });
}

// ---------- RUN THE DEMO ----------
createFile();
readMissingFileDemo();
