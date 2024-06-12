<template>
  <div v-if="!user.name" class="quiz-creation">
    <p>You need to be logged in in order to create a quiz!</p>
  </div>

  <div v-else class="quiz-creation">
    <h1>{{ edit_mode ? 'Editing Quiz' : 'Create Quiz' }}</h1>

    <form @submit.prevent="submitQuiz">
      <div class="form-group">
        <label for="title">Title:</label>
        <input type="text" v-model="quizstore.quiz.title" required>
      </div>
      <div class="form-group">
        <label for="description">Description:</label>
        <textarea v-model="quizstore.quiz.description" maxlength="500" required></textarea>
      </div>
      <div class="form-group">
        <label for="read_time">Question Read Time in seconds:</label>
        <input type="number" v-model="quizstore.read_time_global" @input="quizstore.updateReadTime()" required
          min="1" />
      </div>
      <div class="form-group">
        <label for="answer_time">Question Answer Time in seconds:</label>
        <input type="number" v-model="quizstore.answer_time_global" @input="quizstore.updateAnswerTime()" required
          min="1" />
      </div>
      <div v-for="(question, index) in quizstore.quiz.Questionlist" :key="index" class="question-group">
        <questionCreation :questionIndex="index" />
        <button @click.prevent="quizstore.removeQuestion(index)" :disabled="quizstore.quiz.Questionlist.length <= 1"
          :class="{ 'disabled-button': quizstore.quiz.Questionlist.length <= 1, 'enabled-delete-button': quizstore.quiz.Questionlist.length > 1 }">
          Delete Question
        </button>
      </div>

      <button @click.prevent="quizstore.addQuestion()">Add Question</button>
      &nbsp;
      
      <button type="submit">{{this.edit_mode ? 'Save Changes' : 'Submit Quiz'}}</button>

      <!-- Error message box -->
      <div v-if="error_message" :key="error_message_key" class="error-message">{{ error_message }}</div>
      <!-- Success message box -->
      <div v-if="success_message" class="success-message">{{ success_message }}</div>
    </form>
  </div>
</template>

<script>
import questionCreation from '../components/QuestionCreation.vue';
import axios from "axios";
import { quizstore } from '../globalStorage.js';
import { userStorage as user } from '../globalStorage.js'
import { getCookie } from '../helpers.js'

export default {
  data() {
    return {
      error_message: '',
      error_message_key: 0,
      success_message: '',
      edit_mode: false
    };
  },
  setup() {
    return { quizstore, user };
  },
  components: {
    questionCreation
  },
  props: {
    user_name: String,
    quiz_id: String
  },
  mounted() {
    if (this.quiz_id && this.user_name) {
      this.edit_mode = true;
      this.loadQuiz();
    } else {
      quizstore.resetQuiz();
    }
  },
  methods: {
    async submitQuiz() {
      if (this.edit_mode) {
        this.editQuiz()
      } else {
        this.addQuiz();
      }
    },
    async addQuiz() {

      //perform validation (Maybe cap the amount of questions to 100 or sum)
      const validationResult = quizstore.validateQuiz();
      if (validationResult.error == true) {
        this.error_message = validationResult.message;
        this.error_message_key++; //rerender error_message
        return;
      }

      //set creator of the quiz (no need to check if user.name is empty, since it is checked in validateQuiz())
      quizstore.quiz.creator = user.name;

      // Submit quiz if validation passed
      try {
        const res = await axios.post('/api/' + user.name + '/createQuiz',
          quizstore.quiz,
          {
            headers: { 'authorization': `Bearer ${getCookie('token')}` }
          });

        console.log('Sending this quiz:', quizstore.quiz);
        console.log('Received this response:', res);
        this.success_message = 'Quiz submitted successfully!';
        quizstore.resetQuiz();
        this.error_message = ''; //resetting error message
      } catch (error) {
        console.error('Error submitting quiz:', error);
        this.error_message = 'Failed to submit quiz.';
        this.errorMessageKey++; // Increment key to trigger re-render
      }
    },
    async loadQuiz() {
      try {
        const response = await axios.get("/api/" + this.user_name + "/" + this.quiz_id);
        console.log(response)
        quizstore.quiz = response.data;
      } catch (error) {
        if (error.response.data.message == "Quiz not found") {
          console.log("Quiz not found. Redirecting...")
          this.$router.push({ name: '404NotFound' })
        }
      }
    },
    async editQuiz() {
      try {
        const res = await axios.post(
          '/api/' + user.name + '/' + this.quiz_id + '/edit',
          quizstore.quiz, 
          { headers: { 'authorization': `Bearer ${getCookie('token')}` }}
        );

        console.log('Sending this edited quiz:', quizstore.quiz);
        console.log('Received this response:', res);
        this.success_message = 'Changes submitted successfully!';
        quizstore.resetQuiz();
        this.error_message = ''; //resetting error message
      } catch (error) {
        console.error('Error submitting changes:', error);
        this.error_message = 'Failed to submit changes.';
        this.errorMessageKey++; // Increment key to trigger re-render
      }
    }
  }
};
</script>

<style scoped>
.quiz-creation {
  padding: 20px;
  margin: auto;
}

.form-group {
  margin-bottom: 20px;
}

.question-group {
  margin-bottom: 20px;
}

button {
  padding: 10px 20px;
  background-color: #6200ea;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

button:hover {
  background-color: #3700b3;
}

.enabled-delete-button {
  background-color: #e53935;
}

.enabled-delete-button:hover {
  background-color: #E10600;
}

.disabled-button {
  background-color: #dddddd;
  /* Grey background color */
  color: #777777;
  /* Dark grey text color */
  cursor: not-allowed;
  /* Cursor style */
}

.disabled-button:hover {
  background-color: #dddddd;
  /* Grey background color on hover */
  color: #777777;
  /* Dark grey text color on hover */
}

input[type="text"],
input[type="number"],
textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
  box-sizing: border-box;
  font-size: 16px;
}

textarea {
  resize: vertical;
}

.error-message {
  color: white;
  background-color: #e53935;
  /* Red background color */
  padding: 20px;
  /* Increased padding */
  border-radius: 10px;
  /* Increased border radius */
  position: fixed;
  bottom: 20px;
  /* Adjust as needed */
  right: 20px;
  /* Adjust as needed */
  z-index: 999;
  /* Ensure it's above other elements */
  animation: slideInDown 0.5s ease forwards, fadeOut 5s ease forwards;
  /* Animation */
}

.success-message {
  color: white;
  background-color: #43a047;
  /* Green background color */
  padding: 20px;
  /* Increased padding */
  border-radius: 10px;
  /* Increased border radius */
  position: fixed;
  bottom: 20px;
  /* Adjust as needed */
  right: 20px;
  /* Adjust as needed */
  z-index: 999;
  /* Ensure it's above other elements */
  animation: slideInDown 0.5s ease forwards, fadeOut 5s ease forwards;
  /* Animation */
}

@keyframes slideInDown {
  0% {
    opacity: 0;
    transform: translateY(-50px);
  }

  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeOut {
  0% {
    opacity: 1;
  }

  90% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
}
</style>