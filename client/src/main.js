import { createApp } from "vue";
import router from './router' 
import App from "./App.vue";
import "./assets/tailwind.css";
import { checkTokenExpiry } from "./auth";
import { socket } from "./socket";

// HTTP and WebSocket Setup
const checkInterval = 30 * 60 * 1000; // Check every 30 min
setInterval(checkTokenExpiry, checkInterval);

// Create the Vue application
const app = createApp(App);

// Use router
app.use(router);

// Provide the socket instance to the entire app
app.config.globalProperties.$socket = socket;

// Mount the Vue application
app.mount("#app");
