<template>
  <div class="main-body">
    <h1 class="text-4xl text-center mb-8 font-krabby">Quiz Time!</h1>
    <div class="quiz-session">
      <p>Joined as {{ playerName }}</p>
      <!-- Show waiting message if no questions have been received yet -->
      <p v-if="!message">Waiting for the host to start the game...</p>
      <!-- Display additional messages (like reading time) -->
      <p v-if="message">{{ message }}</p>
    </div>
  </div>
</template>

<script>
import { playerSocket } from "../socket";

export default {
  name: "PlayerLobby",
  props: {
    sessionId: String,
  },
  data() {
    return {
      playerName: JSON.parse(localStorage.getItem('playerName')),
      message: "",
      playerId: JSON.parse(localStorage.getItem('playerId')),
    };
  },
  created() {
    this.listenToQuestions();
  },
  methods: {
    listenToQuestions() {
      playerSocket.on("GameStarted", (data) => {
        console.log(data.message);
        this.$router.push({
          name: "PlayerGame",
          params: { playerName: this.playerName, sessionId: this.sessionId },
          query: { playerId: this.playerId },
        });
      });

      playerSocket.on("error", (error) => {
        console.error("Error received:", error);
        alert(error.message);
      });
    },
  },
  beforeUnmount() {
    playerSocket.off("startGame");
    playerSocket.off("error");
  },
  //beforeRouteLeave(to, from, next) {
  //  const answer = window.confirm("Do you really want to exit the game?");
  //  if (answer) {
  //    next();
  //  } else {
  //    next(false);
  //  }
  //},
};
</script>

<style scoped>
/* Your styles here */
.quiz-session {
  text-align: center;
  padding: 5px;
}
</style>
