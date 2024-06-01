<template>
  <div class="quiz-list">
    <h2>List of Created Quizzes</h2>
    <!-- <ul>
      <li v-for="quiz in quizzes" :key="quiz._id">
        <span>{{ quiz.title }}</span>
      </li>
    </ul>

    <div class="todo-container">
      <ul>
          <li v-for="(quiz, i) in quizzes" :key="quiz._id">
          <div class="todo">
          <span class="todo-name">{{ quiz.title }}</span>
          <span class="todo-description">{{ quiz.description }}</span>
          </div>
          <button class="delete-btn" @click="removeQuiz(quiz, i)">DELETE QUIZ</button>
          </li>
      </ul>
  </div> -->
  </div>
</template>


<script>
import axios from "axios";
/* import user from '../globalStorage.js'
 */
export default {
  name: 'QuizList',
  data() { 
    return {
      quizzes: []
    }
  },
/*   setup() {
    return { user }
  }, */
  async mounted() {
    try {
      const response = await axios.get("/api/allquizzes");
      this.quizzes = response.data;
    } catch (error) {
      console.error(error);
    }
  },
  methods: {
    async removeTodo(item, i) {
      await axios.delete("/api/Quiz/" + item._id);
      this.quizzes.splice(i, 1);
    },
  }
}
  </script>
  

  <style scoped>
  .quiz-list {
    padding: 20px;
    border: 1px solid #ccc;
    border-radius: 4px;
    max-width: 400px;
    margin: 0 auto;
  }
  
  .quiz-list h2 {
    text-align: center;
  }
  
  .quiz-list ul {
    list-style-type: none;
    padding: 0;
  }
  
  .quiz-list li {
    padding: 10px;
    border-bottom: 1px solid #ddd;
  }
  
  .quiz-list li:last-child {
    border-bottom: none;
  }
  </style>
  