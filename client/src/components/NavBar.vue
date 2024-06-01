<template>
  <div class="navbar">
    <a href="#home">Home</a>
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
    <a @click="showRegister">Register</a>
    <Register :rvisible="register_visible" @close="closeRegister"></Register>
    <a @click="showLogin">Login</a>
    <Login :lvisible="login_visible" @close="closeLogin"></Login>
    <a @click="logout">Logout</a>
  </div>
</template>

<script>
const axios = require('axios');
import Register from './RegisterField.vue'
import Login from './LoginField.vue'

export default {
  components:{
    Register,
    Login
  },
  data() {
    return {
      dropdownVisible: false,
      register_visible: false,
      login_visible: false,
      
      username: "",
      password: "",
    };
  },
  methods: {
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
    async logout() {
      const headers = {
        'authorization': `Bearer ${this.getCookie('token')}`
      }
      console.log(headers)

      axios.get('/api/logout', {
        headers: headers
      })
        .then(response => {
          console.log('Respose received:', response.data);
          document.cookie = `token=`;
          document.cookie = `username=`;
        })
        .catch(error => {
          console.error(error.response.data);
        });
    },
    getCookie(name) {
      const value = `; ${document.cookie}`;
      const parts = value.split(`; ${name}=`);
      if (parts.length === 2) return parts.pop().split(';').shift();
    }
  }
};
</script>

<style scoped>
body {
  font-family: Arial, sans-serif;
  margin: 0;
  padding: 0;
}

.navbar {
  background-color: #6200ea;
  overflow: hidden;
}

.navbar a {
  float: left;
  display: block;
  color: white;
  text-align: center;
  padding: 14px 20px;
  text-decoration: none;
}

.navbar a:hover {
  background-color: #3700b3;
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
  box-shadow: 0px 8px 16px 0px rgba(0,0,0,0.2);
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