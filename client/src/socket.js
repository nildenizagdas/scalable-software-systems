import io from "socket.io-client";
import { getCookie } from "../src/helpers";

const token = getCookie("token");

let socket;

if (token) {
  socket = io("http://localhost:3000", {
    query: {
      token: token,
    },
  });
} else {
  socket = io("http://localhost:3000");
}

//socket.on("connect", () => {
//  console.log("Successfully connected to the Socket.IO server!");
//});

export { socket };
