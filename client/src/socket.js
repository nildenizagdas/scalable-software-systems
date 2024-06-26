import io from "socket.io-client";
import { getCookie } from "../src/helpers";

const token = getCookie("token");

const playerSocket = io("http://localhost:3000/player");

const userSocket = token
  ? io("http://localhost:3000/user", {
      auth: {
        token: token,
      },
    })
  : io("http://localhost:3000/user");

if (token) {
  userSocket.on("connect_error", (error) => {
    console.error("Connection failed for user socket!", error);
  });
} else {
  playerSocket.on("connect_error", (error) => {
    console.error("Connection failed for player socket!", error);
  });
}

export { playerSocket, userSocket };
