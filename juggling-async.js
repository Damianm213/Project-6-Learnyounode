/*
 * Exercise 9: JUGGLING ASYNC
 *
 * This program requests data from three URLs at the same time.
 * It saves each response and prints them in the same order
 * as the URLs were provided.
 */

// Load the HTTP module so I can make requests to websites.
const http = require('http');

// Get the three URLs from the command-line arguments.
const urls = [
    process.argv[2],
    process.argv[3],
    process.argv[4]
];

// Create an array to store the responses in the correct order.
const results = [];

// Keep track of how many requests have finished.
let completed = 0;

// Go through each URL and make a request.
urls.forEach(function (url, index) {

    // Make a GET request to the current URL.
    http.get(url, function (response) {

        // Make sure the incoming data is received as regular text.
        response.setEncoding('utf8');

        // Create a variable to collect the full response.
        let fullText = '';

        // Add each piece of data to the response as it arrives.
        response.on('data', function (data) {
            fullText += data;
        });

        // Wait until this response has completely finished.
        response.on('end', function () {

            // Save the response at the same index as its URL.
            results[index] = fullText;

            // Add one to the number of completed requests.
            completed++;

            // Check if all three requests have finished.
            if (completed === 3) {

                // Print the responses in the original URL order.
                results.forEach(function (result) {
                    console.log(result);
                });
            }
        });
    });
});