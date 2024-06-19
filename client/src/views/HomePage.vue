<template>
  <h2>Welcome to Quiz with us!</h2>
  <p>Try out these links:</p>
  <ul>
    <li><RouterLink to="/mine">Your quizzes</RouterLink></li>
    <li><RouterLink to="/create">Create a quiz</RouterLink></li>
    <li><RouterLink to="/blablabla">Not existing site</RouterLink></li>
    <li><RouterLink to="/user/damian">Damian's Quizzes</RouterLink></li>
    <li><RouterLink to="/user/damian/665e3df160273af96005fbcd">Damian's Quiz with ID '665e3df160273af96005fbcd'</RouterLink></li>
  </ul>
  <hr>
  
  <p></p>

  <h2>Available Quizzes</h2>
  <QuizList :quizzes="quizzes"></QuizList>
</template>


<script>
// import axios from "axios";
import API from "../api";
import QuizList from '../components/QuizList.vue';

export default {
  name: 'HomePage',
  components: {
    QuizList
  },
  data() { 
    return {
      quizzes: [],
    }
  },
  async mounted() {
    try {
      const response = await API.get("/allQuizzes");
      console.log(response)
      this.quizzes = response.data;
    } catch (error) {
      console.error(error);
    }
  }
}
</script>


<style scoped>

</style>
