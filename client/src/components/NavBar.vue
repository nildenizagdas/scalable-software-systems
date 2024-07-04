<template>
  <div class="navbar">
    <RouterLink to="/" class="pagetitle">Quiz Qualle</RouterLink>

    <RouterLink to="/join">Join Quiz</RouterLink>

    <div v-if="user.loggedIn">
      <RouterLink to="/mine">My Quizzes</RouterLink>

      <RouterLink to="/create">Create Quiz</RouterLink>

      <a class="user_management" @click="logout">Logout</a>

      <RouterLink to="/mine" class="user_management">
        <u>{{ user.name }}</u>
      </RouterLink>
    </div>
    <div v-else>
      <a class="user_management" @click="showRegister">Register</a>
      <Register :rvisible="register_visible" @close="closeRegister"></Register>

      <a class="user_management" @click="showLogin">Login</a>
      <Login :lvisible="login_visible" @close="closeLogin"></Login>
    </div>

    <!-- 
    <div class="dropdown" @mouseover="showDropdown" @mouseleave="hideDropdown">
      <button class="dropbtn">Menu 
        <i class="fa fa-caret-down"></i>
      </button>
      <div class="dropdown-content" v-if="dropdownVisible">
        <a href="#link1">Link 1</a>
        <a href="#link2">Link 2</a>
        <a href="#link3">Link 3</a>
      </div>
    </div>  
    -->
  </div>
</template>

<script>
import Register from "./RegisterField.vue";
import Login from "./LoginField.vue";
import { deleteCookie } from "../helpers.js";
import API from "../api";
import { userStorage as user } from "../globalStorage.js";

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
        const res = await API.post("/logout");
        console.log("Respose received:", res.data);

        if (res.status == 200) {
          deleteCookie("token");
          deleteCookie("refreshToken");
          deleteCookie("username");
          user.setLoggedOut();
          /* // Redirect to home page
          this.$router.push({name: 'HomePage'}) */
        }
      } catch (error) {
        console.error(error.response?.data);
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
  z-index: 1000;
}

.navbar .pagetitle {
  font-weight: bold;
}

.navbar a {
  float: left;
  display: block;
  color: white;
  text-align: center;
  padding: 14px 20px;
  text-decoration: none;
  cursor: pointer;
}

.navbar .user_management {
  float: right !important;
}

.navbar a:hover:not(.pagetitle) {
  background-color: rgba(0, 0, 0, 0.6);
}

.dropdown {
  float: left;
  overflow: hidden;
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
  display: block;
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

.dropdown:hover .dropbtn {
  background-color: #3700b3;
}
</style>
