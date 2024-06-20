import {createApp} from 'vue'

import router from './router'
import App from './App.vue'
import './assets/tailwind.css'

import { checkTokenExpiry } from './auth';
const checkInterval = 50 * 60 * 1000; // Check every 50 min
setInterval(checkTokenExpiry, checkInterval);

const app = createApp(App)
app.use(router)

app.mount('#app')
