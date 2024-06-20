import {createApp} from 'vue'
import { reactive } from "vue";
import * as io from 'socket.io-client'

import router from './router'
import App from './App.vue'
import './assets/tailwind.css'

import { checkTokenExpiry } from './auth';
const checkInterval = 50 * 60 * 1000; // Check every 50 min
setInterval(checkTokenExpiry, checkInterval);

const app = createApp(App)

export const state = reactive({
  connected: false,
  fooEvents: [],
  barEvents: []
});

const URL = "http://localhost:3000";
export const socket = io(URL);

socket.on("connect", () => {
  state.connected = true;
});

socket.on("disconnect", () => {
  state.connected = false;
});

socket.on("foo", (...args) => {
  state.fooEvents.push(args);
});

socket.on("bar", (...args) => {
  state.barEvents.push(args);
});

app.use(router)

app.mount('#app')
