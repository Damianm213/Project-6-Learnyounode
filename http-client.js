/*
 * Exercise 7: HTTP CLIENT
 *
 * This program makes a GET request to the URL I provide.
 * It prints the response data as it comes in.
 */

// Load the HTTP module so I can make a request to a website.
const http = require('http');

// Get the URL from the command-line arguments.
const url = process.argv[2];

// Make a GET request to the URL.
http.get(url, function (response) {

    // Convert the response data into regular text.
    response.setEncoding('utf8');

    // Print each chunk of data as it comes in.
    response.on('data', function (data) {
        console.log(data);
    });

});