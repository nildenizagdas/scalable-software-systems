<template>
  <div class="quiz-list">
    <div v-if="isOwner">
      <h4>Your quiz</h4>
    </div>
    <div v-else>
      <h4><u>{{ user_name }}</u>'s quiz</h4>
    </div>
    
    <h2>{{ quiz.title }}</h2>
    <b>Description:</b> <p>{{ quiz.description }}</p>
    <b>Questions:</b>
    <ul>
      <li v-for="question in quiz.Questionlist" :key="question._id">
        <b>{{ question.question }}</b>
        <ul>
          <li v-for="answer in question.answers" :key="answer._id">
            <span>{{ answer.text }}</span>
            <span v-if="answer.isCorrect"> - Correct</span>
          </li>
        </ul>
      </li>
    </ul>

    <p></p>
    <div v-if="isOwner">
      <button class="btn play-btn" @click="alert('WIP')">Play Quiz</button>
      <button class="btn edit-btn" @click="alert('WIP')">Edit Quiz</button>
      <button class="btn delete-btn" @click="deleteQuiz()">DELETE QUIZ</button>
    </div>
  </div>
</template>


<script>
import axios from "axios";
import {userStorage as user} from '../globalStorage.js'
import { getCookie } from '../helpers.js'

export default {
  name: 'SingleQuiz',
  props: {
    user_name: String,
    quiz_id: String
  },
  data() { 
    return {
      quiz: {},
      isOwner: this.user_name == user.name,
      userToDisplay: this.user_name || user.name // user.name is currently logged in user
    }
  },
  setup() {
    return { user }
  },
  async mounted() {
    try {
      const response = await axios.get("/api/" + this.userToDisplay + "/" + this.quiz_id);
      console.log(response)
      this.quiz = response.data;
    } catch (error) {
      if (error.response.data.message == "Quiz not found") {
        console.log("Quiz not found. Redirecting...")
        this.$router.push({name: '404NotFound'})
      }
    }
  },
  methods: {
    alert(msg) {
      alert(msg)
    },
    async deleteQuiz() {
      // Only if logged in as the user who created the quiz
      if (this.userToDisplay == user.name) {
        try {
          const res = await axios.delete('/api/' + user.name + '/' + this.quiz_id, {
            headers: { 'authorization': `Bearer ${getCookie('token')}` }
          })
          console.log("Response received:", res.data)

          if (res.status == 200) {
            console.log('Quiz deleted:\n', res.data)
            this.$router.push({name: 'UserQuizzes', params: { user_name: user.name }})
          }

        } catch (error) {
          console.error('Error deleting quiz:\n', error.response ? error.response.data : error.message)
        }

      }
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
