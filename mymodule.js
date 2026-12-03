
/*
 * Exercise 6: MAKE IT MODULAR
 *
 * This module reads a folder and filters the filenames based on
 * the extension provided. It sends the matching filenames back
 * to the main program instead of printing them here.
 */

// Load the filesystem module so I can read folder contents.
const fs = require('fs');

// Export a function so the main program can use this module.
module.exports = function (directory, extension, callback) {

    // Read the directory asynchronously.
    fs.readdir(directory, function (err, files) {

        // If something went wrong, send the error back to the main program.
        if (err) {
            return callback(err);
        }

        // Create an array to store the filenames that match the extension.
        const filteredFiles = [];

        // Go through each filename in the directory.
        files.forEach(function (file) {

            // Check whether the filename ends with the extension provided.
            if (file.endsWith('.' + extension)) {

                // Add the matching filename to the array.
                filteredFiles.push(file);
            }
        });

        // Send the filtered filenames back to the main program.
        callback(null, filteredFiles);
    });
};
