import io from "socket.io-client";
import { getCookie } from "../src/helpers";

const token = getCookie("token");
const playertoken = getCookie("playertoken");

// Socket for player interactions
const playerSocket = playertoken
  ? io("http://localhost:3000/player", {
      query: {
        playertoken: playertoken,
      },
    })
  : io("http://localhost:3000/player");

// Conditional socket for authenticated users
const userSocket = token
  ? io("http://localhost:3000/user", {
      auth: {
        token: token,
      },
    })
  : io("http://localhost:3000/user");

// General connection error handling
if (token) {
  userSocket.on("connect_error", (error) => {
    console.error("Connection failed for user socket!", error);
  });
} else {
  playerSocket.on("connect_error", (error) => {
    console.error("Connection failed for player socket!", error);
  });
}
console.log("hellos");

playerSocket.on("connect", () => {
  console.log("Player socket connected!");
});

playerSocket.on("disconnect", (reason) => {
  console.log("Player socket disconnected:", reason);
});

// Dummy event handler for playerSocket
playerSocket.on("playerEvent", (data) => {
  console.log("Event received on player socket:", data);
});

// Handling connection events for userSocket
userSocket.on("connect", () => {
  if (userSocket.recovered) {
    const { user_id } = userSocket.decoded;
    console.log("ding dong", user_id);
  }
  console.log("User socket has connected!");
});

userSocket.on("disconnect", (reason) => {
  console.log("User socket disconnected:", reason);
});

// Dummy event handler for userSocket
userSocket.on("newPlayer", (data) => {
  console.log("New player joined:", data);
});

// Export the socket instances for use in other parts of the application
export { playerSocket, userSocket };
