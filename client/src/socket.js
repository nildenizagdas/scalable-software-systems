import io from "socket.io-client";
import { getCookie } from "../src/helpers";

const token = getCookie("token");
const playertoken = getCookie("playertoken");
// const playerUrl = "http://localhost:3000/player";
// const userUrl = "http://localhost:3000/user";
const playerUrl = `${process.env.VUE_APP_HOST}:${process.env.VUE_APP_PORT}/player`;
const userUrl = `${process.env.VUE_APP_HOST}:${process.env.VUE_APP_PORT}/user`;

// Socket for player interactions
const playerSocket = playertoken
  ? io(playerUrl, {
      query: {
        playertoken: playertoken,
      },
    })
  : io(playerUrl);

// Conditional socket for authenticated users
const userSocket = token
  ? io(userUrl, {
      auth: {
        token: token,
      },
    })
  : io(userUrl);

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
