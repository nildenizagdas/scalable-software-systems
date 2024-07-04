<template>
    <div class="main-body">
      <h1 class="text-4xl text-center mb-4 font-krabby"> Public Quizzes </h1>
  
      <div v-if="quizzes.length == 0">
        <b>... No Quizzes have been published yet</b>
      </div> 
      <div v-else>
        <QuizList :quizzes="quizzes"></QuizList>
      </div>
    </div>
  </template>
  
  <script>
  import API from "../api";
  import QuizList from "../components/QuizList.vue";
  
  export default {
    name: "BrowseQuizzes",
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
        if (response && response.data) {
          this.quizzes = response.data;
        } else {
          console.error("Invalid response format", response);
        }
      } catch (error) {
        console.log(error.response);
        if (error.response) {
          console.error(error);
          this.$router.push({ name: "404NotFound" });
        }
      }
    },
  };
  </script>
  
  <style scoped></style>
  