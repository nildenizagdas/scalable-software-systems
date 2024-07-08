<template>
  <div class="game-container">
    <h1>Current Question</h1>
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
        </li>
      </ul>
      <button @click="toResult">Skip to Result</button>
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
  </div>
</template>

<script>
import { userSocket } from "../socket";
import { getCookie } from "../helpers";

export default {
  name: "HostGame",
  props: {
    sessionId: String,
  },
  data() {
    return {
      userId: getCookie("token"),
      question: [],
      answer_options: {},
      timeLeft: 0,
      answerDistribution: [],
      correctAnswers: [],
      leaderboard: [],
      currentStage: "question",
      timer: null,
    };
  },
  mounted() {
    if (!this.userId) {
      console.error("Missing user ID");
      alert("You need to log in to host a game");
      return;
    }

    this.initializeGameState();
    this.setupSocketListeners();
  },
  methods: {
    initializeGameState() {
      const savedState = JSON.parse(localStorage.getItem("gameState"));
      if (savedState) {
        const { currentStage, question, answer_options, timeLeft } =
          JSON.stringify(savedState);
        this.currentStage = currentStage;
        this.question = question;
        this.answer_options = answer_options;
        this.timeLeft = timeLeft;
        this.startTimer();
      }
    },
    setupSocketListeners() {
      userSocket.on("newQuestion", (data) => {
        this.question = { text: data.question_text };
        this.timeLeft = data.read_time;
        this.currentStage = "question";
        this.saveGameState();
        this.startTimer();
      });

      userSocket.on('answerSubmit', (data) => {
        console.log(data.message);
      });

      userSocket.on('answerSubmit', (data) => {
        console.log(data.message);
      });

      userSocket.on("answerSubmit", (data) => {
        console.log(data.message);
      });

      userSocket.on("newAnswers", (data) => {
        this.currentStage = "answer";
        this.timeLeft = data.answer_time;
        if (this.timeLeft < 10) {
          this.timeLeft += 10;
        }
        this.answer_options = data.answerText;
        this.saveGameState();
        this.startTimer();
      });

      userSocket.on("Result", (data) => {
        this.currentStage = "result";
        this.leaderboard = data.leaderboard;
        this.answerDistribution = data.answerDistribution;
        this.correctAnswers = data.correct_answers;
        this.saveGameState();
      });

      userSocket.on("finishedPlaying", (data) => {
        console.log(data.message);
        userSocket.emit("deleteSession", { sessionId: this.sessionId });
        this.$router.push({ path: "/user/" + this.usname });
      });

      userSocket.on("error", (error) => {
        console.error("Received error from server:", error);
        alert(error.message);
      });
    },
    nextQuestion() {
      userSocket.emit("sendQuestion", { sessionId: this.sessionId });
      this.currentStage = "waiting"; // Optionally show a loading or waiting message
    },
    toResult() {
      clearInterval(this.timer);
      userSocket.emit("showResult", { sessionId: this.sessionId });
    },
    startTimer() {
      if (this.timer) clearInterval(this.timer);
      this.timer = setInterval(() => {
        if (this.timeLeft > 0) {
          this.timeLeft -= 1;
          this.saveGameState();
        } else {
          clearInterval(this.timer);
          if (this.currentStage === "question") {
            userSocket.emit("showAnswerOptions", {
              sessionId: this.sessionId,
            });
          } else if (this.currentStage === "answer") {
            userSocket.emit("showResult", { sessionId: this.sessionId });
          }
        }
      }, 1000);
    },
    saveGameState() {
      const gameState = {
        currentStage: this.currentStage,
        question: this.question,
        answer_options: this.answer_options,
        timeLeft: this.timeLeft,
      };
      localStorage.setItem("gameState", JSON.stringify(gameState));
    },
  },
  beforeUnmount() {
    if (this.timer) clearInterval(this.timer);
    userSocket.off("newQuestion");
    userSocket.off("newAnswers");
    userSocket.off("Result");
    userSocket.off("finishedPlaying");
    userSocket.off("error");
    localStorage.removeItem("gameState");
  },
};
</script>

<style scoped>
.game-container {
  font-family: "Arial", sans-serif;
  text-align: center;
}

.question-section,
.answer-section,
.result-section {
  margin: 20px;
  padding: 10px;
  border-radius: 8px;
  background-color: #f4f4f8;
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
