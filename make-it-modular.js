
/*
 * Exercise 6: MAKE IT MODULAR
 *
 * This is the main program. It uses mymodule.js to find files
 * with the extension I provide, then prints the matching filenames.
 */

// Load my custom module so I can use its directory filtering function.
const mymodule = require('./mymodule.js');

// Get the directory and extension from the command-line arguments.
const directory = process.argv[2];
const extension = process.argv[3];

// Call the function from mymodule and wait for the results.
mymodule(directory, extension, function (err, files) {

    // Check if there was an error reading the directory.
    if (err) {
        return console.error('There was a problem reading the directory:', err);
    }

    // Print each matching filename on its own line.
    files.forEach(function (file) {
        console.log(file);
    });
});
