/*
 * Exercise 3: MY FIRST I/O!
 *
 * This program reads a file that I provide through the command prompt
 * and counts how many newlines are inside that file.
 */

// Load the filesystem module so I can read files using Node.js.
const fs = require('fs');

// Get the file path from the command-line arguments.
const filePath = process.argv[2];

// Read the file synchronously, meaning the program waits until
// the file has been completely read before moving on.
const fileContents = fs.readFileSync(filePath);

// Convert the file contents into a regular string so I can work with the text.
const text = fileContents.toString();

// Split the text wherever a newline character appears.
// The number of newlines is one less than the number of sections.
const lines = text.split('\n');

// Print the number of newline characters found in the file.
console.log(lines.length - 1);
