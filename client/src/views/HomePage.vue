<template>
  <div class="main-body">
    <h1 class="text-4xl text-center mb-4 font-krabby">Available Quizzes</h1>

    <QuizList :quizzes="quizzes"></QuizList>
  </div>
</template>

<script>
// import axios from "axios";
import API from "../api";
import QuizList from "../components/QuizList.vue";

export default {
  name: "HomePage",
  components: {
    QuizList,
  },
  data() {
    return {
      quizzes: [],
    };
  },
  async mounted() {
    try {
      const response = await API.get("/allQuizzes");
      console.log(response);
      this.quizzes = response.data;
    } catch (error) {
      console.error(error);
    }
  },
};
</script>

<style scoped></style>
