<template>
  <h1>Quiz Time!</h1>
  <div class="quiz-session">
    <!-- Show waiting message if no questions have been received yet -->
    <p v-if="!currentQuestion && !message">Waiting for the host to start the game...</p>
    <!-- Display the current question if available -->
    <p v-if="currentQuestion">{{ currentQuestion.question_text }}</p>
    <!-- Display additional messages (like reading time) -->
    <p v-if="message">{{ message }}</p>
  </div>
</template>

<script>
import { playerSocket } from '../socket';

export default {
  name: 'WaitingRoom',
  props: ['sessionId'],
  data() {
    return {
      currentQuestion: null,
      message: '',
    };
  },
  created() {
    this.listenToQuestions();
  },
  mounted() {
    playerSocket.on("GameStart", (data) => {
      console.log(data.message);
    }); 
  },
  methods: {
    listenToQuestions() {
      playerSocket.on('newQuestion', (data) => {
        console.log(data.message);
        this.currentQuestion = data;
        this.message = '';
      });

      playerSocket.on('reading_Time', (data) => {
        this.message = data.message;
      });

      playerSocket.on('error', (error) => {
        console.error("Error received:", error);
        alert(error.message);
      });
    }
  },
  beforeUnmount() {
    playerSocket.off('newQuestion');
    playerSocket.off('reading_Time');
    playerSocket.off('error');
  }
}
</script>

<style scoped>
/* Your styles here */
.quiz-session {
  text-align: center;
  padding: 20px;
}
</style>
