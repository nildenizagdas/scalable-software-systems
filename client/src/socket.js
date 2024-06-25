import io from "socket.io-client";
import { getCookie } from "../src/helpers";

const token = getCookie("token");

const playerSocket = io("http://localhost:3000/players");

const userSocket = token ? io("http://localhost:3000/users", {
  auth: {
    token: token
  }
}) : io("http://localhost:3000/users");

playerSocket.on("connect_error", (error) => {
  console.error("Connection failed for player socket!", error);
});

userSocket.on("connect_error", (error) => {
  console.error("Connection failed for user socket!", error);
});

export { playerSocket, userSocket };
