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
    <input v-model="username" type="text" placeholder="username">
    <input v-model="password" type="password" placeholder="password">
    <a @click="register">Register</a>
    <a @click="login">Login</a>
    <a @click="logout">Logout</a>
  </div>
</template>

<script>
const axios = require('axios');

export default {
  data() {
    return {
      dropdownVisible: false,
      username: "",
      password: "",
    };
  },
  methods: {
    showDropdown() {
      this.dropdownVisible = true;
    },
    hideDropdown() {
      this.dropdownVisible = false;
    },
    async login() {
      // Define the data for the new user
      const userData = {
        username: this.username,
        password: this.password
      };
      this.username = ""
      this.password = ""

      // Send a POST request to the /createUser endpoint
      await axios.post('/api/login', userData)
        .then(response => {
          console.log('Respose received:', response);
          document.cookie = `token=${response.data.jwt}`;
        })
        .catch(error => {
          console.error(error.response.data);
        });
    },
    async register() {
      // Define the data for the new user
      const userData = {
        username: this.username,
        email: this.username + '@example.com',
        password: this.password
      };
      this.username = ""
      this.password = ""

      // Send a POST request to the /createUser endpoint
      await axios.post('/api/register', userData)
        .then(response => {
          console.log('server reponse was received:\n', response.data);
        })
        .catch(error => {
          console.error('No server response received:\n', error.response.data);
        });
    },
    async logout() {
      const headers = {
        'Authorization': `Bearer ${document.cookie.split('=')[1]}`
      }

      axios.get('/api/logout', {
        headers: headers
      })
        .then(response => {
          console.log('Respose received:', response.data);
          document.cookie = `token=`;
        })
        .catch(error => {
          console.error(error.response.data);
        });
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