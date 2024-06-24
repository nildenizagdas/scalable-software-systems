<template>
  <div class="quiz-session">
    <h1>Quiz Time!</h1>
    <!-- Show waiting message if no questions have been received yet -->
    <p v-if="!currentQuestion && !message">Waiting for the host to start the game...</p>
    <!-- Display the current question if available -->
    <p v-if="currentQuestion">{{ currentQuestion.question_text }}</p>
    <!-- Display additional messages (like reading time) -->
    <p v-if="message">{{ message }}</p>
  </div>
</template>

<script>
import { socket } from '../socket'; // Ensure this is correctly set up to listen to your socket events

export default {
  name: 'QuizSession',
  props: ['sessionId'], // Passed from the router if navigated from another component
  data() {
    return {
      currentQuestion: null,
      message: '', // Initially, there's no message until the host starts the game
    };
  },
  created() {
    this.listenToQuestions();
  },
  methods: {
    listenToQuestions() {
      socket.on('newQuestion', (data) => {
        console.log(data.message);
        this.currentQuestion = data; // Update the current question with data from the server
        this.message = ''; // Clear the waiting message
      });

      socket.on('reading_Time', (data) => {
        this.message = data.message; // Display reading time information
      });

      socket.on('error', (error) => {
        console.error("Error received:", error);
        alert(error.message); // Show error message from the server
      });
    }
  },
  beforeUnmount() {
    socket.off('newQuestion'); // Clean up listeners to prevent memory leaks
    socket.off('reading_Time');
    socket.off('error');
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
