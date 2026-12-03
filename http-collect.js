/*
 * Exercise 8: HTTP COLLECT
 *
 * This program gets data from a URL and collects all of it.
 * Once the response is finished, it prints the character count
 * followed by the complete response.
 */

// Load the HTTP module so I can make a request to a website.
const http = require('http');

// Get the URL from the command-line arguments.
const url = process.argv[2];

// Make a GET request to the URL.
http.get(url, function (response) {

    // Make sure the incoming data is received as regular text.
    response.setEncoding('utf8');

    // Create a variable to store all the data from the response.
    let fullText = '';

    // Add each new piece of data to the text as it arrives.
    response.on('data', function (data) {
        fullText += data;
    });

    // Wait until all the data has been received.
    response.on('end', function () {

        // Print the total number of characters received.
        console.log(fullText.length);

        // Print the complete response.
        console.log(fullText);
    });

});