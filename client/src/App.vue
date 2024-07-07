<template>
  <header class="bg-custom">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <NavBar></NavBar>
  </header>
  <body class="bg-custom min-h-screen flex items-center justify-center">
    <!-- HERE THE SUBPAGES ARE EMBEDDED -->
    <RouterView />
  </body>
</template>

<script>
import NavBar from "./components/NavBar.vue";
import { getCookie } from "./helpers.js";

import { userStorage as user } from "./globalStorage.js";

export default {
  name: "App",
  data() {
    return {
      quizzes: [],
    };
  },
  components: {
    NavBar,
  },
  setup() {
    return { user };
  },
  async mounted() {
    let cookieUsername = getCookie("username");
    console.log("Cookie username:", cookieUsername);
    if (cookieUsername) {
      user.setLoggedIn(cookieUsername);
    } else {
      user.setLoggedOut();
    }
    console.log("User:", user);
  },
};
</script>

<style>
/* adds spongebob flower background image */
.bg-custom {
  background-image: url("assets/sponge4k.jpg"),
    linear-gradient(to bottom, transparent, #050c9c);
  background-size: cover;
  background-repeat: no-repeat;
  background-attachment: fixed;
  background-position: center;
}

.main-body {
  /*background-color: #F5F5DC;
  background-color: #FFF8DB;*/
  background-color: #fff6e9;
  width: 65%;
  position: relative;
  justify-content: center; /* Centers horizontally */
  align-items: center; /* Centers vertically */
  border-radius: 0.5rem;
  margin-top: 10px;
  padding: 20px;
}

.custom-shadow {
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.5); /* Example custom shadow */
}

/* global Button styling */
.default-btn {
  background-color: #ffa500;
  color: white;
  padding: 10px 10px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  margin-right: 5px;
}

.default-btn:hover {
  background-color: yellow;
}

.delete-btn {
  background-color: #e53935;
}

.delete-btn:hover {
  background-color: #e10600;
}

.disabled-btn {
  background-color: #dddddd;
  /* Grey background color */
  color: #777777;
  /* Dark grey text color */
  cursor: not-allowed;
  /* Cursor style */
}

.disabled-btn:hover {
  background-color: #dddddd;
  /* Grey background color on hover */
  color: #777777;
  /* Dark grey text color on hover */
}

.edit-btn {
  background-color: #3074af;
}

.play-btn {
  background-color: #dbdbdb;
}

.error-msg {
  color: white;
  background-color: #e53935;
  /* Red background color */
  padding: 20px;
  /* Increased padding */
  border-radius: 10px;
  /* Increased border radius */
  position: fixed;
  bottom: 20px;
  /* Adjust as needed */
  right: 20px;
  /* Adjust as needed */
  z-index: 999;
  /* Ensure it's above other elements */
  animation: slideInDown 0.5s ease forwards, fadeOut 5s ease forwards;
  /* Animation */
}

.success-msg {
  color: white;
  background-color: #43a047;
  /* Green background color */
  padding: 20px;
  /* Increased padding */
  border-radius: 10px;
  /* Increased border radius */
  position: fixed;
  bottom: 20px;
  /* Adjust as needed */
  right: 20px;
  /* Adjust as needed */
  z-index: 999;
  /* Ensure it's above other elements */
  animation: slideInDown 0.5s ease forwards, fadeOut 5s ease forwards;
  /* Animation */
}

@keyframes slideInDown {
  0% {
    opacity: 0;
    transform: translateY(-50px);
  }

  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeOut {
  0% {
    opacity: 1;
  }

  90% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
}

.error-msg {
  color: white;
  background-color: #e53935;
  /* Red background color */
  padding: 20px;
  /* Increased padding */
  border-radius: 10px;
  /* Increased border radius */
  position: fixed;
  bottom: 20px;
  /* Adjust as needed */
  right: 20px;
  /* Adjust as needed */
  z-index: 999;
  /* Ensure it's above other elements */
  animation: slideInDown 0.5s ease forwards, fadeOut 5s ease forwards;
  /* Animation */
}

.success-msg {
  color: white;
  background-color: #43a047;
  /* Green background color */
  padding: 20px;
  /* Increased padding */
  border-radius: 10px;
  /* Increased border radius */
  position: fixed;
  bottom: 20px;
  /* Adjust as needed */
  right: 20px;
  /* Adjust as needed */
  z-index: 999;
  /* Ensure it's above other elements */
  animation: slideInDown 0.5s ease forwards, fadeOut 5s ease forwards;
  /* Animation */
}

@keyframes slideInDown {
  0% {
    opacity: 0;
    transform: translateY(-50px);
  }

  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeOut {
  0% {
    opacity: 1;
  }

  90% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
}
</style>
