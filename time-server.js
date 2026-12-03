/*
 * Exercise 10: TIME SERVER
 *
 * This program creates a TCP server that sends the current
 * date and time whenever someone connects to it.
 */

// Load the net module so I can create a TCP server.
const net = require('net');

// Get the port number from the command-line arguments.
const port = Number(process.argv[2]);

// Create the server and handle incoming connections.
const server = net.createServer(function (socket) {

    // Get the current date and time.
    const date = new Date();

    // Format the date as YYYY-MM-DD hh:mm.
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hour = String(date.getHours()).padStart(2, '0');
    const minute = String(date.getMinutes()).padStart(2, '0');

    // Put all the date and time parts together.
    const formattedDate = year + '-' + month + '-' + day + ' ' + hour + ':' + minute + '\n';

    // Send the date and time, then close the connection.
    socket.end(formattedDate);
});

// Start listening for connections on the port I provided.
server.listen(port);