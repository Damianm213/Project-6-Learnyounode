/*
 * Exercise 11: HTTP FILE SERVER
 *
 * This program creates an HTTP server that sends the contents
 * of a file whenever someone makes a request.
 */

// Load the HTTP module to create the server.
const http = require('http');

// Load the filesystem module to read the file.
const fs = require('fs');

// Get the port number and file path from the command-line arguments.
const port = Number(process.argv[2]);
const filePath = process.argv[3];

// Create the HTTP server.
const server = http.createServer(function (request, response) {

    // Create a stream to read the file and send it to the response.
    const fileStream = fs.createReadStream(filePath);

    // Send the file contents to the client.
    fileStream.pipe(response);

});

// Start the server on the port provided.
server.listen(port);