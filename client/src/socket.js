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

socket.on("error", (error) => {
  console.error("Error from server:", error);
});

export { socket };
