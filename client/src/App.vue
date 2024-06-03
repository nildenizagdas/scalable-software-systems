<template>
  <header>
    <NavBar></NavBar>
  </header>

  <div class="main">
    <!-- HERE THE SUBPAGES ARE EMBEDDED -->
    <RouterView />
  </div>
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
.main {
  margin: 0 auto;
  margin-top: 1rem;
  max-width: 800px;
  padding: 20px;

  border: 1px solid #ccc;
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

.btn {
  color: white;
  padding: 10px;
  margin: 2px;
  cursor: pointer;
  border: none;
}

/* ============================ Quiz detail ============================ */
.delete-btn {
  background-color: #f44336;
}

.edit-btn {
  background-color: #dbdbdb;
}

.play-btn {
  background-color: #dbdbdb;
}

</style>