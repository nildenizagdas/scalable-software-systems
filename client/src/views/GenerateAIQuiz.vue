<template>
  <div class="main-body w-1/3">
    <h1 class="text-4xl text-center mb-4 font-bold text-gray-800">Generate AI-Powered Quiz</h1>
    <div>
      <label class="block mb-2 text-lg">Enter topic for quiz:</label>
      <input v-model="quizTopic" type="text" placeholder="Topic"
        class="search-bar mb-4 p-3 border-2 border-blue-500 rounded-lg w-full text-lg" />

      <button v-if="!quizCreated" @click="generateQuiz"
        class="mt-4 text-lg bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded">
        Generate Quiz
      </button>
    </div>
  </div>
</template>

<script>
import API from "../api";
import { userStorage as user } from "../globalStorage.js";
export default {
  data() {
    return {
      quizTopic: "",
      quizCreated: false,
    };
  },
  methods: {
    async generateQuiz() {
      try {
        const response = await API.post(`${user.name}/genaiQuiz`, {
          input: this.quizTopic,
        });
        if (response.data) {
          console.log("the response is", response);
          console.log("quizId", response.data.quizId);
          this.$router.push({
            path: "/user/" + user.name + "/" + response.data.quizId,
          })
        }
      } catch (error) {
        console.error("Failed to generate quiz:", error);
      }
    },
  },
};
</script>

<style scoped>
.search-bar {
  outline: none;
}
</style>
