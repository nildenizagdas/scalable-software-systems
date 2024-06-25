what does beforeunmount do and
what is in here the this object, where is it defined
<template>
  <h1 class="quiz-title">Join a quiz</h1>
  <div v-if="!user.name">
    <p>You need to be logged in to join a quiz!</p>
  </div>
  <div v-else>
    <div v-if="!pinEntered">
      Enter Game PIN to join a quiz:
      <input v-model="accessPin" type="text" placeholder="Game PIN" class="search-bar mb-4 p-2 border-2 border-blue-500 rounded-lg w-full" />
      <button class="btn play-btn" @click="joinQuiz()">Join!</button>
    </div>
    <div v-else>
      Choose a Player Name:
      <input v-model="playerName" type="text" placeholder="Player Name" class="search-bar mb-4 p-2 border-2 border-blue-500 rounded-lg w-full" />
      <button class="btn play-btn" @click="emitJoinSession()">Join Session!</button>
    </div>
  </div>
</template>

<script>
// src/socket.js
import { socket } from '../socket'; 
//import API from '../api.js'; 
import { userStorage as user } from '../globalStorage.js'; 

export default {
  name: 'JoinQuiz',
  data() {
    return {
      accessPin: '',
      playerName: '',  
      pinEntered: false, 
      user
    };
  },
  methods: {
    joinQuiz() {
      this.pinEntered = true; 
    },
    emitJoinSession() {
      if (!this.accessPin || !this.playerName) {
        alert('Please enter both a PIN and a Player Name.');
        return;
      }
      console.log("we test stuff")
      socket.emit('joinSession', {
        nickname: this.playerName,
        pin: this.accessPin
      });

      socket.on('error', (error) => { 
        console.error("Received error from server:", error);
        alert(error.message); // Show error message from the server
      });

      socket.on('joinedSession', (data) => {
        console.log(data.message); // Confirm joining
        // Navigate to quiz session or show session details
        this.$router.push({ name: 'QuizSession', params: { sessionId: data.sessionId } });
      });
    }
  }
}
</script>

<style scoped>
/* Your existing styles */
</style>
