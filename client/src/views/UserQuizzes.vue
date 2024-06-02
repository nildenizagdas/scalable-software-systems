<template>
  <div class="quiz-list">
    <div v-if="!user_name || user_name == user.name">
      <h2>Your created quizzes</h2>
    </div>
    <div v-else>
      <h2><u>{{ user_name }}</u>'s created quizzes</h2>
    </div>

    <!-- shown on /mine if not logged in -->
    <div v-if="!user_name && !user.name">
      <h3>You have to log in first!</h3>
    </div>

    <div v-if="quizzes.length == 0">
      <!-- shown on /mine if no quiz was created yet -->
      <div v-if="!user_name || user_name == user.name">
        <b>... None. <RouterLink to="/create">Create</RouterLink> a quiz first!</b>
      </div>
      <div v-else>
        <b>... None created yet</b>
      </div>
    </div>

    <div v-for="quiz in quizzes" :key="quiz._id">
      <hr>
      <h3>{{ quiz.title }}</h3>
      <p>{{ quiz.description }}</p>
      <RouterLink :to="'/user/' + userToDisplay + '/' + quiz._id">View quiz</RouterLink>
    </div>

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
import {userStorage as user} from '../globalStorage.js'

export default {
  name: 'UserQuizzes',
  props: {
    user_name: String
  },
  data() { 
    return {
      quizzes: [],
      userToDisplay: this.user_name || user.name // user.name is currently logged in user
    }
  },
  setup() {
    return { user }
  },
  async mounted() {
    try {
      const response = await axios.get("/api/" + this.userToDisplay + "/quizzes");
      console.log(response)
      this.quizzes = response.data;
    } catch (error) {
      console.log(error.response)
      if (error.response.data.message == "User not found") {
        console.log("User not found. Redirecting...")
        this.$router.push({name: '404NotFound'})
      }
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
  