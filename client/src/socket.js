import io from "socket.io-client";
import { getCookie } from "../src/helpers";

const token = getCookie("token");
const playertoken = getCookie("playertoken");
const playerUrl = `${process.env.VUE_SOCKET_URL}/player`;
const userUrl = `${process.env.VUE_SOCKET_URL}/user`;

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
