<template>
  <h1 class="quiz-title">Join a quiz</h1>
  <p></p>
  
  <div v-if="!pinEntered">
    Enter Game PIN to join a quiz:
    <input v-model="accessPin" type="text" placeholder="Game PIN" class="search-bar mb-4 p-2 border-2 border-blue-500 rounded-lg w-full" />
    <p></p>
    <button class="btn play-btn" @click="joinQuiz()">Join!</button>
  </div>
  <div v-else>
    Choose a Player Name:
    <input v-model="playerName" type="text" placeholder="Player Name" class="search-bar mb-4 p-2 border-2 border-blue-500 rounded-lg w-full" />
  </div>

</template>


<script>
import API from "../api.js";
import {userStorage as user} from '../globalStorage.js'

export default {
  name: 'JoinQuiz',
  props: {
    user_name: String,
    quiz_id: String
  },
  data() { 
    return {
      accessPin: '',
      playerName: user.name, // user.name is currently logged in user
    }
  },
  setup() {
    return { user }
  },
  methods: {
    async joinQuiz() {
      try {
        
        const res = await API.post(user.name + '/' + this.quiz_id)
        console.log("Response received:", res.data)

        if (res.status == 200) {
          console.log('Quiz deleted:\n', res.data)
          this.$router.push({name: 'UserQuizzes', params: { user_name: user.name }})
        }

      } catch (error) {
        console.error('Error deleting quiz:\n', error.response ? error.response.data : error.message)
      }
    },
  }
}
</script>


<style scoped>
h3 {
  text-align: left;
}
.answer-list h2, .quiz-title {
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
</style>
