<template>
  <div class="navbar">
    <RouterLink to="/" class="pagetitle">Quiz Qualle</RouterLink>

    <RouterLink to="/join">Join Quiz</RouterLink>

    <div class="user-menu">
      <div class="dropdown" @mouseover="showDropdown" @mouseleave="hideDropdown" :class="{ 'logged-out': !user.loggedIn }">
        <button class="dropbtn">Menu 
          <i class="fa fa-caret-down"></i>
        </button>
        <div class="dropdown-content" v-if="dropdownVisible">
          <div v-if="user.loggedIn">
            <RouterLink to="/mine">My Quizzes</RouterLink>
            <RouterLink to="/create">Create Quiz</RouterLink>
            <RouterLink to="/play">Play Quiz</RouterLink>
            <a @click="logout">Logout</a>
          </div>
          <div v-else>
            <a @click="showRegister">Register</a>
            <Register :rvisible="register_visible" @close="closeRegister"></Register>

            <a @click="showLogin">Login</a>
            <Login :lvisible="login_visible" @close="closeLogin"></Login>

            <RouterLink to="/create">Create Quiz</RouterLink>
            <RouterLink to="/play">Play Quiz</RouterLink>
          </div>
        </div>
      </div>
  
      <div class="user-info" v-if="user.loggedIn">
        <span class="username">{{ user.name }}</span>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios';
import Register from './RegisterField.vue';
import Login from './LoginField.vue';
import { getCookie, deleteCookie } from '../helpers.js';
import { userStorage as user } from '../globalStorage.js';

export default {
  components: {
    Register,
    Login,
  },
  data() {
    return {
      dropdownVisible: false,
      register_visible: false,
      login_visible: false,
    };
  },
  setup() {
    return { user };
  },
  methods: {
    async logout() {
      try {
        const res = await axios.get('/api/logout', {
          headers: { 'authorization': `Bearer ${getCookie('token')}` }
        });
        console.log('Response received:', res.data);

        if (res.status === 200) {
          deleteCookie('token');
          deleteCookie('username');
          user.setLoggedOut();
          /* // Redirect to home page
          this.$router.push({ name: 'HomePage' }); */
        }
      } catch (error) {
        console.error(error.response.data);
      }
    },
    showRegister() {
      this.register_visible = true;
    },
    closeRegister() {
      this.register_visible = false;
    },
    showLogin() {
      this.login_visible = true;
    },
    closeLogin() {
      this.login_visible = false;
    },
    showDropdown() {
      this.dropdownVisible = true;
    },
    hideDropdown() {
      this.dropdownVisible = false;
    },
  },
};
</script>

<style scoped>
body {
  font-family: Arial, sans-serif;
  margin: 0;
  padding: 0;
}

.navbar {
  overflow: hidden;
  background-color: rgba(0, 0, 0, 0.3) !important;
  user-select: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 10px;
}

.navbar .pagetitle {
  font-weight: bold;
  padding: 14px 20px;
  margin: 0;
}

.user-menu {
  display: flex;
  align-items: center;
  margin-left: auto;
}

.navbar a {
  color: white;
  text-align: center;
  padding: 14px 20px;
  text-decoration: none;
  cursor: pointer;
  display: block;
}

.navbar .user_management {
  float: right !important;
}

.navbar a:hover:not(.pagetitle) {
  background-color: rgba(0, 0, 0, 0.6);
}

.dropdown {
  overflow: hidden;
}

.dropdown.logged-out {
  margin-left: -30px; /* Adjusted to ensure full visibility of "Create a Quiz" */
}

.dropdown .dropbtn {
  cursor: pointer;
  font-size: 16px;
  border: none;
  outline: none;
  color: white;
  padding: 14px 20px;
  background-color: inherit;
  font-family: inherit;
  margin: 0;
}

.dropdown-content {
  display: none;
  position: absolute;
  background-color: #f9f9f9;
  min-width: 160px;
  box-shadow: 0px 8px 16px 0px rgba(0, 0, 0, 0.2);
  z-index: 1;
}

.dropdown-content a {
  float: none;
  color: black;
  padding: 12px 16px;
  text-decoration: none;
  display: block;
  text-align: left;
}

.dropdown-content a:hover {
  background-color: #ddd;
}

.dropdown:hover .dropdown-content {
  display: block;
}

.dropdown:hover .dropbtn {
  background-color: #3700b3;
}

.user-info {
  margin-left: 10px; /* Adjusted for spacing */
}

.username {
  color: white;
  font-weight: bold;
  padding: 14px 20px;
}
</style>
