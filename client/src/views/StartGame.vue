<template>
  <button class="btn start-btn" @click="startGame">Start Game</button>
  <div v-if="responseMessage" class="response-message">{{ responseMessage }}</div>
  <div v-if="errorMessage" class="error-message">{{ errorMessage }}</div>
</template>

<script>
import { socket } from "../socket";

export default {
  data() {
    return {
      responseMessage: '',
      errorMessage: '',
    };
  },
  methods: {
    startGame() {
      // Emit the startGame event with user_id and quiz_id and handle the callback
      socket.emit('startGame', {
        user_id: "665b017d81930fe8a23d3666",
        quiz_id: "66774ae0b853942511161318",
      }, (response) => {
        if (response.success) {
          this.responseMessage = response.message;
          console.log('Received response from server:', response);
        } else {
          this.errorMessage = response.message;
          console.error('Error from server:', response);
        }
      });

      // Listen for the global gameStarted event and log it to the console
      socket.on('gameStarted', (data) => {
        console.log('Game started:', data);
        this.responseMessage = data.message;
      });

      // Listen for errors from the server and log them to the console
      socket.on('error', (error) => {
        console.error('Error from server:', error);
        this.errorMessage = error.message;
      });
    }
  }
};
</script>

<style>
.response-message {
  color: green;
}
.error-message {
  color: red;
}
</style>
