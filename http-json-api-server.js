/*
 * Exercise 13: HTTP JSON API SERVER
 *
 * This program creates an HTTP server with two endpoints.
 * One returns the time as hours, minutes, and seconds.
 * The other returns the Unix timestamp in milliseconds.
 */

// Load the HTTP module to create the server.
const http = require('http');

// Get the port number from the command-line arguments.
const port = Number(process.argv[2]);

// Create the HTTP server.
const server = http.createServer(function (request, response) {

    // Parse the URL so I can check the requested path and query string.
    const url = new URL(request.url, 'http://localhost');

    // Get the ISO date provided in the query string.
    const iso = url.searchParams.get('iso');

    // Convert the ISO date into a JavaScript Date object.
    const date = new Date(iso);

    // Check if the request is for the parsetime endpoint.
    if (url.pathname === '/api/parsetime') {

        // Get the hour, minute, and second from the date.
        const time = {
            hour: date.getHours(),
            minute: date.getMinutes(),
            second: date.getSeconds()
        };

        // Send the time information as JSON.
        response.writeHead(200, { 'Content-Type': 'application/json' });
        response.end(JSON.stringify(time));

    // Check if the request is for the unixtime endpoint.
    } else if (url.pathname === '/api/unixtime') {

        // Get the number of milliseconds since January 1, 1970.
        const time = {
            unixtime: date.getTime()
        };

        // Send the Unix timestamp as JSON.
        response.writeHead(200, { 'Content-Type': 'application/json' });
        response.end(JSON.stringify(time));

    } else {

        // Return a not found response for any other path.
        response.writeHead(404);
        response.end();
    }
});

// Start listening on the port provided.
server.listen(port);