<template>
  <div class="quiz-container">
    <h1 class="quiz-title" v-if="quiz">Playing {{ quiz.title }}!</h1>

    <div class="button-container">
      <button class="btn connect-btn" @click="connect">Connect</button>
      <button class="btn disconnect-btn" @click="disconnect">Disconnect</button>
    </div>

    <form @submit.prevent="onSubmit" class="submit-form">
      <input :value="value" @input="$emit('update:value', $event.target.value)" class="input-field" />
      <button type="submit" :disabled="isLoading" class="submit-btn">Submit</button>
    </form>

    <button class="btn start-btn" @click="startGame">Start Game</button>

    <div v-if="responseMessage" class="response-message">{{ responseMessage }}</div>
    <div v-if="errorMessage" class="error-message">{{ errorMessage }}</div>
  </div>
</template>

<script>
import { socket } from '../socket';
import API from '../api.js';
import { userStorage as user, quizstore } from '../globalStorage.js';

export default {
  name: 'PlayQuiz',
  props: {
    isLoading: {
      type: Boolean,
      default: false,
    },
    value: {
      type: String,
      default: '',
    },
    quiz_id: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      quiz: null,
      responseMessage: '',
      errorMessage: '',
      userToDisplay: user.name,
    };
  },
  computed: {
    userId() {
      return quizstore.quiz ? quizstore.quiz.creator : null;
    },
    quizId() {
      return quizstore.quiz ? quizstore.quiz._id : null;
    }
  },
  async mounted() {
    await this.loadQuiz();
  },
  methods: {
    async loadQuiz() {
      try {
        const response = await API.get(`${this.userToDisplay}/${this.quiz_id}`);
        this.quiz = response.data;
      } catch (error) {
        console.error("Failed to fetch quiz:", error);
        if (error.response && error.response.data.message === "Quiz not found") {
          console.log("Quiz not found. Redirecting...");
          this.$router.push({ name: '404NotFound' });
        }
      }
    },
    onSubmit() {
      this.$emit('update:isLoading', true);

      // Example: Emitting a socket event
      // socket.timeout(5000).emit('create-something', this.value, () => {
      //   this.$emit('update:isLoading', false);
      // });
    },
    connect() {
      // Example: Connecting to socket
      // socket.connect();
    },
    disconnect() {
      // Example: Disconnecting from socket
      // socket.disconnect();
    },
    startGame() {
      socket.emit('startGame', {
        quiz_id: this.quiz_id,
      }, (response) => {
        if (response.success) {
          this.responseMessage = response.message;
          console.log('Received response from server:', response);
        } else {
          this.errorMessage = response.message;
          console.error('Error from server:', response);
        }
      });

      // Example: Listening for socket events
      socket.on('gameStarted', (data) => {
        console.log('Game started:', data);
        this.responseMessage = data.message;
      });

      socket.on("authentication_error", (data) => {
        console.error('Authentication error:', data.message);
      });

      socket.on('error', (error) => {
        console.error('Error from server:', error);
        this.errorMessage = error.message;
      });
    }
  }
};
</script>

<style scoped>
.quiz-container {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  background-color: #f0f0f0;
  border-radius: 8px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
}

.quiz-title {
  text-align: center;
  font-size: 24px;
  margin-bottom: 20px;
}

.button-container {
  text-align: center;
  margin-bottom: 20px;
}

.btn {
  padding: 10px 20px;
  font-size: 16px;
  cursor: pointer;
  border: none;
  border-radius: 4px;
  background-color: #3498db;
  color: white;
  transition: background-color 0.3s ease;
}

.btn:hover {
  background-color: #2980b9;
}

.submit-form {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

.input-field {
  flex: 1;
  padding: 10px;
  font-size: 16px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.submit-btn {
  padding: 10px 20px;
  font-size: 16px;
  cursor: pointer;
  border: none;
  border-radius: 4px;
  background-color: #27ae60;
  color: white;
  transition: background-color 0.3s ease;
}

.submit-btn:disabled {
  background-color: #95a5a6;
  cursor: not-allowed;
}

.start-btn {
  display: block;
  margin: 0 auto;
  padding: 12px 24px;
  font-size: 18px;
  background-color: #e67e22;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.start-btn:hover {
  background-color: #d35400;
}

.response-message {
  margin-top: 20px;
  text-align: center;
  font-size: 18px;
  color: #27ae60;
}

.error-message {
  margin-top: 20px;
  text-align: center;
  font-size: 18px;
  color: #c0392b;
}
</style>
