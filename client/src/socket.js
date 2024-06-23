import io from "socket.io-client";

// Establish a global Socket.IO connection
const socket = io("http://localhost:3000"); // Adjust the URL/port as needed
console.log("is there something happening");
socket.on("connect", () => {
  console.log("Successfully connected to the Socket.IO server!");
});

export {socket}
