<template>
  <button class="btn start-btn" @click="startGame">Start Game</button>
</template>

<script>
import { socket } from "../socket";

export default {
  methods: {
    startGame() {
      // Emit the startGame event with user_id and quiz_id
      socket.emit('startGame', {
        user_id: "665b017d81930fe8a23d3666",
        quiz_id: "66774ae0b853942511161318",
      });

      // Listen for the response from the server and log it to the console
      socket.on('startGameResponse', (response) => {
        console.log('Received response from server:', response);
      });

      // Listen for errors from the server and log them to the console
      socket.on('error', (error) => {
        console.error('Error from server:', error);
      });

      // Listen for the global gameStarted event and log it to the console
      socket.on('gameStarted', (data) => {
        console.log('Game started:', data);
      });
    }
  }
};
</script>
