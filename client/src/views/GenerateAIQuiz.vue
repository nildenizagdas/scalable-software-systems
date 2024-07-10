<template>
  <div class="main-body w-1/3">
    <h1 class="text-4xl text-center mb-4 font-bold text-gray-800">
      Generate AI-Powered Quiz
    </h1>
    <div>
      <label class="block mb-2 text-lg">Enter topic for quiz:</label>
      <input
        v-model="quizTopic"
        type="text"
        placeholder="Topic"
        class="search-bar mb-4 p-3 border-2 border-blue-500 rounded-lg w-full text-lg" />

      <button
        v-if="!isLoading"
        @click="generateQuiz"
        class="mt-4 text-lg bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded">
        Generate Quiz
      </button>
      <button
        v-else
        class="mt-4 text-lg bg-blue-500 text-white font-bold py-2 px-6 rounded opacity-50 cursor-not-allowed">
        Loading...
      </button>
    </div>
  </div>
</template>

<script>
import { API } from "../api";
import { userStorage as user } from "../globalStorage.js";
export default {
  data() {
    return {
      quizTopic: "",
      isLoading: false, // Added loading state
    };
  },
  methods: {
    async generateQuiz() {
      this.isLoading = true; // Set loading to true when request starts
      try {
        const response = await API.post(`${user.name}/genaiQuiz`, {
          input: this.quizTopic,
        });
        if (response.data) {
          console.log("the response is", response);
          console.log("quizId", response.data.quizId);
          this.$router.push({
            path: "/user/" + user.name + "/" + response.data.quizId,
          });
        }
      } catch (error) {
        console.error("Failed to generate quiz:", error);
      }
      this.isLoading = false; // Reset loading state whether success or fail
    },
  },
};
</script>

<style scoped>
.search-bar {
  outline: none;
}
</style>
