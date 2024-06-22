import { createApp } from "vue";
import router from './router' 
import App from "./App.vue";
import "./assets/tailwind.css";
import { checkTokenExpiry } from "./auth";
import io from "socket.io-client";

// HTTP and WebSocket Setup
const checkInterval = 30 * 60 * 1000; // Check every 30 min
setInterval(checkTokenExpiry, checkInterval);

// Create the Vue application
const app = createApp(App);

// Use router
app.use(router);

// Establish a global Socket.IO connection
const socket = io("http://localhost:3000"); // Adjust the URL/port as needed
console.log("is there something happening");
socket.on("connect", () => {
  console.log("Successfully connected to the Socket.IO server!");
});

// Provide the socket instance to the entire app
app.config.globalProperties.$socket = socket;

// Mount the Vue application
app.mount("#app");
