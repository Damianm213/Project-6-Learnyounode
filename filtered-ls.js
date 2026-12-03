
/*
 * Exercise 5: FILTERED LS
 *
 * This program looks through a folder and finds files that match
 * the file extension I provide. It then prints each matching
 * filename on its own line.
 */

// Load the filesystem module so I can read the contents of a folder.
const fs = require('fs');

// Load the path module so I can check the extensions of files.
const path = require('path');

// Get the folder location and file extension from the command-line arguments.
const folder = process.argv[2];
const extension = '.' + process.argv[3];

// Read the folder asynchronously.
fs.readdir(folder, function (err, files) {

    // Check if there was a problem reading the folder.
    if (err) {
        return console.error(err);
    }

    // Go through each filename in the folder.
    files.forEach(function (file) {

        // Check if the file's extension matches the one I entered.
        if (path.extname(file) === extension) {

            // Print the filename if it has the correct extension.
            console.log(file);
        }
    });
});
