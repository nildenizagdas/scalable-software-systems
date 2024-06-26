<template>
  <div class="quiz-lobby">
    <h1 class="quiz-title">Welcome to the Quiz Lobby</h1>

    <div class="quiz-details">
      <h2>PIN:</h2>
      <p class="pin">{{ quiz.pin }}</p>
    </div>

    <div class="joined-players">
      <h2>Players Joined:</h2>
      <ul v-if="joinedPlayers.length > 0" class="player-list">
        <li v-for="player in joinedPlayers" :key="player.id" class="player-item">
          {{ player.name }}
        </li>
      </ul>
      <p v-else>No players have joined yet</p>
    </div>

    <div v-if="messageFromServer" class="response-message">
      <p>{{ messageFromServer }}</p>
    </div>
  </div>
</template>

<script>
import { userSocket } from '../socket';

export default {
  data() {
    return {
      quiz: {
        id: 1,
        pin: '123456',
      },
      joinedPlayers: [
        // { id: 1, name: 'Player1' },
        // { id: 2, name: 'Player2' }
      ],
    };
  },
  async mounted() {
    userSocket.on('joinedSession', (data) => {
      console.log('Response: ', data);
      this.responseMessage = data.message;
    });
  },
  computed: {
    messageFromServer() {
      return this.$route.query.message || '';
    },
  },
  beforeRouteLeave(to, from, next) {
    const answer = window.confirm('Do you really want to exit the game?');
    if (answer) {
      next();
    } else {
      next(false);
    }
  },

};
</script>

<style scoped>
.quiz-lobby {
  max-width: 900px;
  margin: 50px auto;
  padding: 30px;
  background-color: #f0f0f0;
  border: 2px solid #ccc;
  border-radius: 12px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  text-align: center;
}

.quiz-title {
  font-size: 28px;
  margin-bottom: 30px;
}

.quiz-details,
.joined-players {
  margin-bottom: 30px;
}

.quiz-details h2,
.joined-players h2 {
  font-size: 22px;
  margin-bottom: 15px;
}

.pin {
  font-size: 24px;
  font-weight: bold;
  color: #007bff;
}

.player-list {
  list-style-type: none;
  padding: 0;
}

.player-item {
  margin-bottom: 10px;
  font-size: 18px;
}

.joined-players p {
  font-style: italic;
  color: #888;
}
</style>
