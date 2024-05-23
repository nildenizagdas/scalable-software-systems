import { createApp } from 'vue'
import axios from "axios";

import App from './App.vue'

axios.defaults.baseURL = '/api/';

createApp(App).mount('#app')
