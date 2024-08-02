import io from "socket.io-client";
import { getCookie } from "../src/helpers";
import { VUE_SOCKET_URL } from "../globals.js";

const token = getCookie("token");
const playertoken = getCookie("playertoken");
//const playerUrl = `ws://0.0.0.0:3000/player`;
//const userUrl = `ws://0.0.0.0:3000/user`;
const playerUrl = `${VUE_SOCKET_URL}/player`;
const userUrl = `${VUE_SOCKET_URL}/user`;

const playerSocket = playertoken
  ? io(playerUrl, {
      query: {
        playertoken: playertoken,
      },
    })
  : io(playerUrl);

const userSocket = token
  ? io(userUrl, {
      auth: {
        token: token,
      },
    })
  : io(userUrl);

if (token) {
  userSocket.on("connect_error", (error) => {
    console.error("Connection failed for user socket!", error);
  });
} else {
  playerSocket.on("connect_error", (error) => {
    console.error("Connection failed for player socket!", error);
  });
}

console.log(playerSocket, userSocket);

export { playerSocket, userSocket };
