/*
 * Exercise 12: HTTP UPPERCASERER
 *
 * This program creates a server that receives POST requests,
 * changes the incoming text to uppercase, and sends it back.
 */

// Load the HTTP module to create the server.
const http = require('http');

// Load through2-map to change the incoming data.
const map = require('through2-map');

// Get the port number from the command-line arguments.
const port = Number(process.argv[2]);

// Create the HTTP server.
const server = http.createServer(function (request, response) {

    // Check that the request is a POST request.
    if (request.method === 'POST') {

        // Convert the incoming data to uppercase and send it back.
        request.pipe(map(function (chunk) {
            return chunk.toString().toUpperCase();
        })).pipe(response);

    } else {

        // Ignore requests that are not POST requests.
        response.end();
    }
});

// Start listening on the port provided.
server.listen(port);