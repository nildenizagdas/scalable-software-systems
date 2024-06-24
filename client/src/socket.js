import { io } from "socket.io-client"; // Make sure to use destructuring here

const socket = io("http://localhost:3000"); // Ensure the server is listening on this port

console.log("Attempting to connect to Socket.IO server...");
socket.on("connect", () => {
  console.log("Successfully connected to the Socket.IO server!");
});

export { socket };
