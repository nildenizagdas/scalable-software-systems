<template>
  <div>
    <h1 class="quiz-title" v-if="quiz">Playing {{ quiz.title }}!</h1>

    <button @click="connect">Connect</button>
    <button @click="disconnect">Disconnect</button>

    <form @submit.prevent="onSubmit">
      <input :value="value" @input="$emit('update:value', $event.target.value)" />
      <button type="submit" :disabled="isLoading">Submit</button>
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
    user_id: {
      type: String,
      required: true,
    }
  },
  data() {
    return {
      quiz: null,
      responseMessage: '',
      errorMessage: '',
      userToDisplay: this.user_id || user.name,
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

      // Example: Listening for socket events
      socket.on('gameStarted', (data) => {
        console.log('Game started:', data);
        this.responseMessage = data.message;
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
h3 {
  text-align: left;
}
.answer-list h2,
.quiz-title {
  text-align: center;
}

.answer-list ul {
  list-style-type: none;
  padding: 0;
}

.answer-list li {
  padding: 10px;
  border-bottom: 1px solid #ddd;
}

.answer-list li:last-child {
  border-bottom: none;
}

.answer-correct {
  color: green;
}
.response-message {
  color: green;
}
.error-message {
  color: red;
}
</style>
