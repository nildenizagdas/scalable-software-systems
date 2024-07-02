<template>
    <div>
      <h1>Current Question</h1>
      <div>{{ question.text }}</div>
      <!-- Display question details -->
    </div>
  </template>
  
  <script>
  import { userSocket } from "../socket";
  export default {
    name: 'HostGame',
    props: ['sessionId'],
    data() {
      return {        
        userId:this.$route.query.userId,
        question: {}
      };
    },
    mounted() {
      userSocket.on('newQuestion', (data) => {
      this.question.text = data.question_text; // Adjust according to data structure
      console.log("Received question:", this.question.text);
      console.log(data)
      });

      userSocket.on("error", (error) => {
        console.error("Received error from server:", error);
        alert(error.message);
      });
      userSocket.emit('sendQuestion', { sessionId: this.sessionId });
    },
    
  };
  </script>
  