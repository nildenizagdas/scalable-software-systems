<template>
  <header>
    <NavBar></NavBar>
  </header>

  <body class="bg-custom min-h-screen flex items-center justify-center">
  <div class="main">
    <!-- HERE THE SUBPAGES ARE EMBEDDED -->
    <RouterView />
  </div>
  </body>
</template>

<script>
import NavBar from "./components/NavBar.vue";
import { getCookie } from './helpers.js'

import {userStorage as user} from './globalStorage.js'

export default {
  name: "App",
  data() {
    return {
      quizzes: [],
    };
  },
  components: {
    NavBar
  },
  setup() {
    return { user }
  },
  async mounted() {
    let cookieUsername = getCookie('username')
    console.log('Cookie username:', cookieUsername)
    if (cookieUsername) {
      user.setLoggedIn(cookieUsername)
    } else {
      user.setLoggedOut()
    }
    console.log('User:', user)
   

    
  }
};
</script>

<style>

.bg-custom {
  background-image: url('assets/sponge4k.jpg'), linear-gradient(to bottom, transparent, #050c9c);
  background-size: cover;
  background-repeat: no-repeat; 
  background-attachment: fixed;
  background-position: center;
}

.main {
  margin: 0 auto;
  margin-top: 1rem;
  max-width: 800px;
  padding: 20px;
  /*background-color: #F1F0E8;
  border: 1px solid #ccc;*/
  border-radius: 4px;
}

.form {
  display: flex;
  flex-direction: column;
  align-items: center;
}

h3 {
  font-size: 22px;
  font-weight: bold;
  text-align: center;
}

/* Buttons */

.btn {
  color: white;
  padding: 10px;
  margin: 5px;
  cursor: pointer;
  border: none;
}

.delete-btn {
  background-color: #f44336;
}

.edit-btn {
  background-color: #3074af;
}

.play-btn {
  background-color: #008000;
}

</style>
