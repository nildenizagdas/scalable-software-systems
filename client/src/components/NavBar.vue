<template>
  <div class="navbar">
    <RouterLink
      to="/"
      class="pagetitle font-krabby text-white text-2xl md:text-3xl ml-0 md:ml-20">
      Quiz Qualle
    </RouterLink>
    <div class="user-menu">
      <div class="user-info" v-if="user.loggedIn">
        <span class="username flex text-gray-300">
          logged in as
          <RouterLink to="/mine" class="underline ml-2 text-white font-krabby">
            {{ user.name }}
          </RouterLink>
        </span>
      </div>
      <div
        class="dropdown mr-0 md:mr-20"
        :class="{ 'logged-out': !user.loggedIn }"
        ref="dropdown">
        <button class="dropbtn" @click="toggleDropdown">
          <font-awesome-icon :icon="['fas', 'bars']" class="text-2xl" />
        </button>
        <div
          class="z-10 py-2 dropdown-content absolute right-custom2 md:right-custom1"
          v-if="dropdownVisible">
          <div v-if="user.loggedIn" @click="toggleDropdown">
            <RouterLink to="/mine" class="border-b-2 border-gray-100">
              My Quizzes
            </RouterLink>
            <RouterLink to="/join" class="border-b-2 border-gray-100">
              Join Quiz
            </RouterLink>
            <RouterLink to="/browse" class="border-b-2 border-gray-100">
              Browse for Quiz
            </RouterLink>
            <RouterLink to="/create" class="border-b-2 border-gray-100">
              Create Quiz
            </RouterLink>
            <RouterLink
              to="/generate-ai-quiz"
              class="border-b-2 border-gray-100">
              Generate AI Quiz
            </RouterLink>
            <a @click="logout">Logout</a>
          </div>
          <div v-else>
            <a @click.prevent="showRegister">Register</a>
            <Register
              :rvisible="register_visible"
              @close="closeRegister"></Register>

            <a @click.prevent="showLogin">Login</a>
            <Login :lvisible="login_visible" @close="closeLogin"></Login>

            <RouterLink
              to="/join"
              class="border-b-2 border-gray-100"
              @click="toggleDropdown">
              Join Quiz
            </RouterLink>
            <RouterLink
              to="/create"
              class="border-b-2 border-gray-100"
              @click="toggleDropdown">
              Create Quiz
            </RouterLink>
            <RouterLink to="/browse" @click="toggleDropdown">
              Browse for Quiz
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Register from "./RegisterField.vue";
import Login from "./LoginField.vue";
import { deleteCookie } from "../helpers.js";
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
      deleteCookie("token");
      deleteCookie("refreshToken");
      deleteCookie("username");
      user.setLoggedOut();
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
    toggleDropdown() {
      this.dropdownVisible = !this.dropdownVisible;
    },
    handleClickOutside(event) {
      if (this.dropdownVisible && !this.$refs.dropdown.contains(event.target)) {
        this.closeLogin();
        this.closeRegister();
        this.dropdownVisible = false;
      }
    },
  },
  mounted() {
    document.addEventListener("click", this.handleClickOutside);
  },
  beforeUnmount() {
    document.removeEventListener("click", this.handleClickOutside);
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
  padding: 14px 20px;
}

.user-menu {
  display: flex;
  align-items: center;
  margin-left: auto;
}

.navbar .user_management {
  float: right !important;
}

.dropdown {
  overflow: hidden;
}

.dropdown.logged-out {
  margin-left: -30px;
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
  /*background-color: #f9f9f9;*/
  background-color: white;
  min-width: 120px;
  box-shadow: 0px 8px 16px 0px rgba(0, 0, 0, 0.2);
  border-radius: 5px;
}

.dropdown-content a {
  float: none;
  padding: 12px 16px;
  text-decoration: none;
  display: block;
}

.dropdown-content a:hover {
  background-color: #ddd;
}

.dropdown:hover .dropdown-content {
  display: block;
}

.dropbtn:hover {
  background-color: rgba(0, 0, 0, 0.6);
  border-radius: 5px;
}

.user-info {
  margin-left: 10px; /* Adjusted for spacing */
}

.username {
  font-weight: bold;
  padding: 14px 20px;
}
</style>
