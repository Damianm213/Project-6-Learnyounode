
/*
 * Exercise 4: MY FIRST ASYNC I/O!
 *
 * This program reads a file without making the program wait for it
 * to finish. Once the file is read, it counts the newlines and
 * prints the total in the console.
 */

// Load the filesystem module so I can read files.
const fs = require('fs');

// Get the file path from the command-line arguments.
const filePath = process.argv[2];

// Read the file asynchronously.
// The callback runs once Node.js finishes reading the file.
fs.readFile(filePath, function (err, data) {

    // Check if something went wrong while reading the file.
    if (err) {
        return console.error(err);
    }

    // Convert the file contents into text.
    const text = data.toString();

    // Split the text at each newline character.
    const lines = text.split('\n');

    // Subtract one to get the actual number of newlines.
    console.log(lines.length - 1);
});
