<script>
import { socket } from '../socket'; // Ensure this is correctly set up to listen to your socket events

export default {
  name: 'QuizSession',
  props: ['sessionId'], // Passed from the router if navigated from another component
  data() {
    return {
      currentQuestion: null,
      message: '',
    };
  },
  created() {
    this.listenToQuestions();
  },
  methods: {
    listenToQuestions() {
      socket.on('newQuestion', (data) => {
        console.log(data.message);
        this.currentQuestion = data;
        this.message = ''; // Reset any previous reading time messages
      });

      socket.on('reading_Time', (data) => {
        this.message = data.message;
      });

      socket.on('error', (error) => {
        alert(error.message); // Handle errors appropriately
      });
    }
  },
  beforeUnmount() { // Changed from beforeDestroy to beforeUnmount
    socket.off('newQuestion'); // Clean up listeners to prevent memory leaks
    socket.off('reading_Time');
    socket.off('error');
  }
}
</script>

<style scoped>
/* Your styles here */
</style>
