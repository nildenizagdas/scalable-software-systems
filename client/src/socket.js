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

// Export the socket instances for use in other parts of the application
export { playerSocket, userSocket };
