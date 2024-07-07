<template>
  <div class="main-body">
    <!-- Question Stage -->
    <div v-if="currentStage === 'question'" class="question-section">
      <div class="question-text">{{ question.text }}</div>
      <div class="timer">Time left: {{ timeLeft }} seconds</div>
    </div>

    <!-- Answer Options Stage -->
    <div v-if="currentStage === 'answer'" class="answer-options-section">
      <div class="question-text">{{ question.text }}</div>
      <ul class="answers-list">
        <li v-for="(answer, index) in answer_options" :key="index">
          {{ answer }}
          <!-- Directly bind the string value -->
        </li>
      </ul>
      <div class="timer">Time left to answer: {{ timeLeft }} seconds</div>
    </div>

    <!-- Results Stage -->
    <div v-if="currentStage === 'result'" class="result-section">
      <h2>Results</h2>
      <ul class="answers-list">
        <li
          v-for="(answer, index) in correctAnswers"
          :key="index"
          :class="{ 'correct-answer': answer.isCorrect }">
          {{ answer.text }} - Selected by
          {{ answerDistribution[index] }} players
        </li>
      </ul>
      <ul>
        <li v-for="(result, index) in leaderboard" :key="index">
          {{ result.nickname }}: {{ result.score }} points
        </li>
      </ul>
      <button @click="nextQuestion">Next Question</button>
    </div>
    Hosting Game {{ sessionId }}
  </div>
</template>

<script>
import { userSocket } from "../socket";
import { getCookie } from "../helpers";

export default {
  name: "HostGame",
  props: ["sessionId"],
  data() {
    return {
      /* Token for authentication */
      userId: getCookie("token"),
      question: [],
      answer_options: {},
      timeLeft: 0,
      answerDistribution: [],
      correctAnswers: [],
      leaderboard: [],
      currentStage: "question",
    };
  },
  mounted() {
    if (!this.userId) {
      console.error("Missing user ID");
      alert("You need to log in to play the game");
      return;
    }

    userSocket.on("newQuestion", (data) => {
      this.question = { text: data.question_text };
      this.timeLeft = data.read_time;
      this.currentStage = "question";
      this.startTimer();
    });

    userSocket.on("newAnswers", (data) => {
      this.currentStage = "answer";
      this.timeLeft = data.answer_time;
      if (this.timeLeft < 10) {
        this.timeLeft += 10;
      }
      this.answer_options = data.answerText;
      this.startTimer();
    });

    userSocket.on("Result", (data) => {
      this.currentStage = "result";
      this.leaderboard = data.leaderboard;
      this.answerDistribution = data.answerDistribution;
      this.correctAnswers = data.correct_answers;
    });

    userSocket.on("finishedPlaying", (data) => {
      console.log(data.message);
      userSocket.emit("deleteSession", {
        sessionId: this.sessionId,
        userID: this.userId,
      });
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

<style scoped>
.question-section,
.answer-section,
.result-section {
  margin: 20px;
  padding: 10px;
  border-radius: 8px;
}

.question-text {
  font-size: 24px;
  margin-bottom: 15px;
}

.answers-list {
  list-style-type: none;
  padding: 0;
}

.answers-list li {
  background-color: #e0e0e0;
  padding: 10px;
  margin-top: 5px;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.answers-list li:hover {
  background-color: #bada55;
}

.timer {
  font-weight: bold;
  color: #ff6347;
}
.correct-answer {
  color: green;
  font-weight: bold;
}

button {
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  background-color: #4caf50;
  color: white;
  cursor: pointer;
  margin-top: 20px;
}

button:hover {
  background-color: #45a049;
}
</style>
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
