<template>
    <div>
      <h1>Generate AI-Powered Quiz</h1>
      <input v-model="quizTopic" placeholder="Enter topic for quiz">
      <button v-if="!quizCreated" @click="generateQuiz()">Generate Quiz</button>
    </div>
  </template>
  
  
  <script>
  import API from "@/api"
  export default {
    data() {
      return {
        quizTopic: '',
        quizCreated: false
      };
    },
    methods: {
      async generateQuiz() {
        try {
        console.log("hey")
        const response = await API.post('/YourUserName/genaiQuiz', { input: this.quizTopic });
        console.log(response);
        if (response.data) {
          this.$router.push({ name: 'HostLobby', params: { sessionId: response.data.sessionId } });
        }
        } catch (error) {
          console.error("Failed to generate quiz:", error);
        }
      }
    }
  };
  </script>
  