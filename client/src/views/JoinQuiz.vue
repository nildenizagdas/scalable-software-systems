<template>
  <h1 class="quiz-title">Join a quiz</h1>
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
</template>

<script>
import { playerSocket } from '../socket'; // Import the socket instance
import { setCookie } from '../helpers';

export default {
  name: 'JoinQuiz',
  data() {
    return {
      accessPin: '',
      playerName: '',
      pinEntered: false,
    };
  },
  methods: {
    joinQuiz() {
      playerSocket.emit('existsSession', {
        pin: this.accessPin
      }, (response) => {
        if (response.success) {
          this.pinEntered = true;
          localStorage.setItem('pin', JSON.stringify(this.accessPin)); 
        } else {
          alert('Game PIN could not be recognized!');
        }
      });
    },

    emitJoinSession() {
      playerSocket.emit('joinSession', {
        pin: this.accessPin, // JSON.parse(localStorage.getItem('pin')),
        nickname: this.playerName,
      });

      playerSocket.on('error', (error) => { 
        console.error("Received error from server:", error);
        alert(error.message); 
      });

      playerSocket.on('joinedSession', (data) => {
        console.log(data.message); 
        if (data.token) {
          setCookie('player_uuid', data.token);
        }
        this.$router.push({ name: 'WaitingRoom', params: { sessionId: data.sessionId } });
      });
    },
  }
};
</script>


<style scoped>
</style>
