<!--<template>-->
<!--  <h1 class="quiz-title">{{ quiz.title }}</h1>-->

<!--  <div v-if="isOwner">-->
<!--    <h3><RouterLink :to="'/user/' + user_name">Your</RouterLink> quiz</h3>-->
<!--  </div>-->
<!--  <div v-else>-->
<!--    <h3><u><RouterLink :to="'/user/' + user_name">{{ user_name }}</RouterLink></u>'s quiz</h3>-->
<!--  </div>-->

<!--  <b>Description:</b> <p>{{ quiz.description }}</p>-->
<!--  <b>Questions:</b>-->
<!--  <div class="answer-list">-->
<!--    <ul>-->
<!--      <li v-for="question in quiz.questions" :key="question._id">-->
<!--        <b>{{ question.question }}</b>-->
<!--        <ul>-->
<!--          <li v-for="answer in question.answers" :key="answer._id">-->
<!--            <span v-if="answer.isCorrect" class="answer-correct">✅</span>-->
<!--            <span v-else>❌</span>-->
<!--            &nbsp;-->
<!--            <span>{{ answer.text }}</span>-->
<!--          </li>-->
<!--        </ul>-->
<!--      </li>-->
<!--    </ul>-->
<!--  </div>-->

<!--  <p></p>-->
<!--  <div v-if="isOwner">-->
<!--    <button class="btn play-btn" @click="playQuiz()">Play Quiz</button>-->
<!--    <button class="btn edit-btn" @click="editQuiz()">Edit Quiz</button>-->
<!--    <button class="btn delete-btn" @click="deleteQuiz()">DELETE QUIZ</button>-->
<!--  </div>-->
<!--</template>-->

<template>
  <div>
    <h1 class="quiz-title">{{ quiz.title }}</h1>

    <div v-if="isOwner">
      <h3><RouterLink :to="'/user/' + user_name">Your</RouterLink> quiz</h3>
    </div>
    <div v-else>
      <h3><u><RouterLink :to="'/user/' + user_name">{{ user_name }}</RouterLink></u>'s quiz</h3>
    </div>

    <b>Description:</b> <p>{{ quiz.description }}</p>
    <b>Questions:</b>
    <div class="question-list">
      <ul>
        <li v-for="question in quiz.questions" :key="question._id">
          <div class="question">
            <button class="question-btn" @click="toggleAnswers(question)">
              <b>{{ question.question }}</b>
            </button>
            <ul v-if="question.showAnswers">
              <li v-for="answer in question.answers" :key="answer._id">
                <span v-if="answer.isCorrect" class="answer-correct">✅</span>
                <span v-else>❌</span>
                &nbsp;
                <span>{{ answer.text }}</span>
              </li>
            </ul>
          </div>
        </li>
      </ul>
    </div>

    <p></p>
    <div v-if="isOwner">
      <button class="btn play-btn" @click="playQuiz()">Play Quiz</button>
      <button class="btn edit-btn" @click="editQuiz()">Edit Quiz</button>
      <button class="btn delete-btn" @click="deleteQuiz()">DELETE QUIZ</button>
    </div>
  </div>
</template>

<script>
import API from "../api";
import {userStorage as user} from '../globalStorage.js'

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
      const response = await API.get(this.userToDisplay + "/" + this.quiz_id);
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
    toggleAnswers(question) {
      question.showAnswers = !question.showAnswers;
    },
    alert(msg) {
      alert(msg);
    },
    editQuiz() {
      this.$router.push('/user/' + this.userToDisplay + '/' + this.quiz_id + '/edit');
    },
    playQuiz() {
      this.$router.push('/play/' + this.quiz_id);
    },
    async deleteQuiz() {
      // Only if logged in as the user who created the quiz
      if (this.userToDisplay == user.name) {
        try {
          const res = await API.delete(user.name + '/' + this.quiz_id)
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
.question {
  margin-bottom: 20px;
  border: 1px solid #ccc;
  padding: 10px;
}
.question-btn {
  background-color: #f0f0f0;
  border: none;
  padding: 10px;
  cursor: pointer;
  width: 100%;
  text-align: left;
}
.question-btn:hover {
  background-color: #e0e0e0;
}
.answer-list {
  margin-top: 10px;
}
.answer-correct {
  color: green;
}
.btn {
  margin-right: 10px;
}
</style>

