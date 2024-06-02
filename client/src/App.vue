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
      loggedIn: false,
      loggedInUsername: "",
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
  }/* ,
  methods: {
    updateLoginStatus(status) {
      this.loggedIn = status.loggedIn
      this.loggedInUsername = status.loggedInUsername
    }
  }, */
};
</script>

<style>
.main {
  margin: auto;
  margin-top: 3rem;
  max-width: 400px;
}

.form {
  display: flex;
  flex-direction: column;
  align-items: center;
}

 h3{
  font-size: 22px;
  font-weight: bold;
  text-align: center;
}

.input {
  width: 100%;
  padding: 10px;
}

.submit-button {
  width: 400px;
  padding: 10px;
  background-color: #1976d2;
  color: white;
  cursor: pointer;
}

.todo-container {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.todo-container ul {
  width: 100%;
  list-style: none;
  padding: 0;
}

.todo-container ul li {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 10px;
  border-bottom: 1px solid #e0e0e0;
}

.todo {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  padding: 10px;
  max-width: 250px;
}

.todo-name {
  font-size: 18px;
  font-weight: bold;
}

.todo-description {
  max-width: 70%;
  font-size: 14px;
}

.btn {
  color: white;
  padding: 10px;
  margin: 2px;
  cursor: pointer;
  border: none;
}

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