<template>
  <div class="main-body">
    <div>
      <h1>Current Question</h1>
      <div v-if="currentStage === 'question'">
        <div>{{ question.text }}</div>
        <div>Time left: {{ timeLeft }}</div>
      </div>
      <div v-if="currentStage === 'answer'">
        <div>{{ question.text }}</div>
        <!-- Display answers here -->
        <div>Time left: {{ timeLeft }}</div>
      </div>
      <div v-if="currentStage === 'result'">
        <!-- Display leaderboard or results here -->
        <button v-if="currentStage === 'result'" @click="nextQuestion">
          Next Question
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { userSocket } from "../socket";

export default {
  name: "HostGame",
  props: ["sessionId"],
  data() {
    return {
      userId: this.$route.query.userId,
      question: {},
      answers:{},
      timeLeft: 0,
      rank:{},
      currentStage: 'result',  // can be 'waiting', 'question', 'answer', 'result'
    };
  },
  mounted() {
    userSocket.on("newQuestion", (data) => {
      this.question = { text: data.question_text };
      this.timeLeft = data.read_time;
      this.currentStage = "question";
      this.startTimer();
    });

    userSocket.on("newAnswers", (data) => {
      this.currentStage = "answer";
      this.timeLeft = data.answer_time;
      this.answers =data.answer_text
      this.startTimer();
    });

    userSocket.on("Result", (data) => {
      this.currentStage = "result";
      this.rank = data.rank;
    });

    userSocket.on("error", (error) => {
      console.error("Received error from server:", error);
      alert(error.message);
    });
  },
  methods: {
    nextQuestion() {
      userSocket.emit("sendQuestion", { sessionId: this.sessionId });
      this.currentStage = "waiting"; // Optionally show a loading or waiting message
    },
    startTimer() {
      if (this.timer) clearInterval(this.timer);
      this.timer = setInterval(() => {
        if (this.timeLeft > 0) {
          this.timeLeft -= 1;
        } else {
          clearInterval(this.timer);
          if (this.currentStage === "question") {
            userSocket.emit("showAnswerOptions", { sessionId: this.sessionId });
          } else if (this.currentStage === "answer") {
            userSocket.emit("showResult", { sessionId: this.sessionId });
          }
        }
      }, 1000);
    },
  },
  beforeUnmount() {
    if (this.timer) clearInterval(this.timer);
  },
};
</script>

<!-- <script>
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
  </script> -->
