<template>
  <div class="question-creation">
    <div v-if="isEditing" class="question-form">
      <!-- Question creation form -->
      <div class="form-group">
        <label for="question">Question: {{ questionIndex+1 }}</label>
        <input type="text" v-model="quizstore.quiz.Questionlist[questionIndex].question" required>
      </div>
      <!-- Answer creation form -->
      <div v-for="(answer, index) in quizstore.quiz.Questionlist[questionIndex].answers" :key="index" class="form-group">

        <label for="text">Answer:</label>
        <input type="text" v-model="answer.text" required>

        <label for="isCorrect">Is Correct:</label>
        <input type="checkbox" v-model="answer.isCorrect">

        <button @click="quizstore.removeAnswer(questionIndex, index)"
          :disabled="quizstore.quiz.Questionlist[questionIndex].answers.length <= 2" type="button" class="delete-button">-
        </button>
      </div>
      <!-- Add answer button -->
      <button @click="quizstore.addAnswer(questionIndex)" 
        :disabled="quizstore.quiz.Questionlist[questionIndex].answers.length >= 4"  type="button" class="add-button">
        Add Answer
      </button>
      <!-- Hide button -->
      <button @click="hide" type="button" class="hide-button">hide</button>
    </div>
    <div v-else class="question-display">
      <p>{{ quizstore.quiz.Questionlist[questionIndex].question }}</p>
      <button @click="edit"  type="button" class="edit-button">Edit</button>
    </div>
  </div>
</template>
 
<script>
import {quizstore} from '../globalStorage.js'

export default {
  props: {
    questionIndex: Number,
  },
  data() {
    return {
      question: '',
      isEditing: true // State to control editing mode
    };
  },
  setup() {
    return { quizstore };
  },
  methods: {
    hide() {
      this.isEditing = false;
    },
    edit() {
      this.isEditing = true;
    }
  },
};
</script>

<style scoped>
.question-creation {
  border: 2px solid lightgray;
  padding: 20px;
  margin-bottom: 20px;
}

.form-group {
  margin-bottom: 10px;
}

.question-display {
  display: flex;
  align-items: center;
}

.question-display p {
  margin-right: 10px;
}

.add-button,
.hide-button,
.edit-button {
  padding: 5px 10px;
  background-color: #ffa500;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  margin-right: 5px;
}

.delete-button {
  padding: 5px 10px;
  background-color: #e53935;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  margin-right: 5px;
}

.delete-button:hover,
.add-button:hover,
.hide-button:hover,
.edit-button:hover {
  background-color: #3700b3;
}

.delete-button:hover {
  background-color: #E10600;
}

.delete-button:disabled,
.add-button:disabled {
  background-color: #dddddd;
  color: #777777;
  cursor: not-allowed;
}
</style>
