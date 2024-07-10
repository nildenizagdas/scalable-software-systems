<template>
  <div class="modal-overlay" v-if="rvisible">
    <div class="modal bg-custom-color">
      <button class="close-button" @click="close">X</button>
      <h3>Register</h3>
      <div class="form">
        <input
          type="text"
          class="input"
          v-model="username"
          placeholder="Username" />
        <input type="email" class="input" v-model="email" placeholder="Email" />
        <input
          type="password"
          class="input"
          v-model="password"
          placeholder="Password" />
        <button class="submit-button" @click="register">Register</button>
        <div
          v-if="responseMessage"
          :class="{
            'response-message': true,
            success: responseType === 'success',
            error: responseType === 'error',
          }">
          <p>{{ responseMessage }}</p>
          <ul v-if="errors.length">
            <li v-for="error in errors" :key="error">{{ error }}</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { API } from "../api";
import { userStorage as user } from "../globalStorage.js";
import { setCookie } from "../helpers.js";

export default {
  props: {
    rvisible: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      username: "",
      email: "",
      password: "",
      responseMessage: "",
      responseType: "",
      errors: [],
    };
  },
  methods: {
    close() {
      this.$emit("close");
      this.username = "";
      this.email = "";
      this.password = "";
      this.responseMessage = "";
      this.responseType = "";
    },
    async register() {
      // Define the data for the new user
      const userData = {
        username: this.username,
        email: this.email,
        password: this.password,
      };

      // Clear form fields and previous messages
      this.password = "";
      this.responseMessage = "";
      this.responseType = "";
      this.errors = [];

      // Send a POST request to the /register endpoint
      try {
        const res_register = await API.post("/register", userData);
        this.responseMessage = res_register.data.message;
        this.username = "";
        this.email = "";

        // Also directly login the user after sucessfull registration
        // userData can be reused
        const res_login = await API.post("/login", userData);
        this.responseType = "success";
        this.close();

        setCookie("token", res_login.data.jwt);
        setCookie("username", res_login.data.username);
        user.setLoggedIn(res_login.data.username);
      } catch (error) {
        this.responseMessage = error.response
          ? error.response.data.message
          : error.message;
        this.responseType = "error";
        if (error.response && error.response.data.errors) {
          this.errors = error.response.data.errors;
        }
      }
    },
  },
};
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000; /* Ensure it's above other content */
}

.modal {
  position: relative;
  background: white;
  padding: 20px;
  border-radius: 5px;
  width: 400px;
  max-width: 90%;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.close-button {
  position: absolute;
  top: 10px;
  right: 10px;
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
}

.close-button:hover {
  color: red;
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
  margin-bottom: 20px;
}

.input {
  width: 100%;
  padding: 10px;
  margin-bottom: 1rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 16px;
}

.input::placeholder {
  color: lightgray;
}

.submit-button {
  width: 100%;
  padding: 10px;
  background-color: #1976d2;
  color: white;
  cursor: pointer;
  border: none;
  border-radius: 4px;
  font-size: 16px;
}

.submit-button:hover {
  background-color: #155a9c;
}

.response-message {
  margin-top: 20px;
  font-size: 14px;
}

.response-message.success {
  color: green;
}

.response-message.error {
  color: red;
}

.response-message ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.response-message li {
  margin-bottom: 5px;
}
</style>
