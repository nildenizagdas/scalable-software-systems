import io from "socket.io-client";
import { getCookie } from "./helpers.js";

const token = getCookie("token");

const socket = io("http://localhost:3000", {
  query: {
    token: token,
  },
});

socket.on("connect", () => {
  console.log("Successfully connected to the Socket.IO server!");
});

export { socket };
