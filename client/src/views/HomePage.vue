<template>
  
  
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
