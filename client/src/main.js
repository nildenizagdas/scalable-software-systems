import { createApp } from 'vue'
import { library } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import { faTrashCan } from '@fortawesome/free-regular-svg-icons';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import { faXmark } from '@fortawesome/free-solid-svg-icons';
import { faEllipsisVertical } from '@fortawesome/free-solid-svg-icons';
import { faCirclePlus } from '@fortawesome/free-solid-svg-icons';
import { faBars } from '@fortawesome/free-solid-svg-icons';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';

import { checkTokenExpiry } from "./auth";
import router from './router'
import App from './App.vue'
import './assets/tailwind.css'

library.add(faTrashCan);
library.add(faCheck);
library.add(faXmark);
library.add(faEllipsisVertical);
library.add(faCirclePlus);
library.add(faBars);
library.add(faArrowRight);

const checkInterval = 30 * 60 * 1000; // Check every 30 min
setInterval(checkTokenExpiry, checkInterval);

// HTTP and WebSocket Setup
const app = createApp(App);
app.component('font-awesome-icon', FontAwesomeIcon);
app.use(router)
app.mount('#app')
