<template>
  <div>
    <h1>Generate AI-Powered Quiz</h1>
    <input v-model="quizTopic" placeholder="Enter topic for quiz" />
    <button v-if="!quizCreated" @click="generateQuiz">Generate Quiz</button>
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
        const response = await API.post(user.name + "/genaiQuiz", {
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
    },
  },
};
</script>
