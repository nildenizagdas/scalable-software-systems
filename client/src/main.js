import { createApp } from 'vue'

import router from './router'
import App from './App.vue'
import './assets/tailwind.css'
// Import the FontAwesome core
import { library } from '@fortawesome/fontawesome-svg-core';

// Import FontAwesome icon component
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import { faTrashCan } from '@fortawesome/free-regular-svg-icons';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import { faXmark } from '@fortawesome/free-solid-svg-icons';
import { faEllipsisVertical } from '@fortawesome/free-solid-svg-icons';
import { faCirclePlus } from '@fortawesome/free-solid-svg-icons';

library.add(faTrashCan);
library.add(faCheck);
library.add(faXmark);
library.add(faEllipsisVertical);
library.add(faCirclePlus);

const app = createApp(App)
app.component('font-awesome-icon', FontAwesomeIcon);
app.use(router)
app.mount('#app')
