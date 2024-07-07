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
        <button
          v-for="(answer, index) in answer_options"
          :key="index"
          @click="submitAnswer(index)"
          :disabled="answerSubmitted">
          {{ answer }}
        </button>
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
  </div>
</template>

<script>
import { userSocket } from "../socket";

export default {
  name: "PlayerGame",
  props: {
    session_id: String,
  },
  data() {
    return {
      playerId: localStorage.getItem("playerId"),
      playerName: localStorage.getItem("playerName"),
      question: {},
      answer_options: [],
      timeLeft: 0,
      answerDistribution: [],
      correctAnswers: [],
      leaderboard: [],
      rank: 0,
      score: 0,
      totalScore: 0,
      currentStage: "question",
      answerSubmitted: false, // Track if answer has been submitted
    };
  },
  mounted() {
    if (!this.playerId || !this.playerName) {
      alert("Please enter your name and join the game first.");
      this.$router.push({ name: "JoinGame" });
    }

    userSocket.on("readTime", (data) => {
      this.question = { text: data.question_text };
      this.timeLeft = data.read_time;
      this.currentStage = "question";
      this.startTimer();
    });

    userSocket.on("Answer_time", (data) => {
      this.currentStage = "answer";
      this.timeLeft = data.answer_time;
      this.answer_options = data.answerText;
      this.startTimer();
      this.answerSubmitted = false; // Reset for new question
    });

    userSocket.on("Result", (data) => {
      this.currentStage = "result";
      this.leaderboard = data.leaderboard;
      this.answerDistribution = data.answerDistribution;
      this.rank = data.rank;
      this.score = data.score;
      this.totalScore = data.totalScore;
      this.correctAnswers = data.correct_answers;
    });

    userSocket.on("error", (error) => {
      console.error("Received error from server:", error);
      alert(error.message);
    });
  },
  methods: {
    submitAnswer(index) {
      this.answerSubmitted = true; // Prevent further submissions
      userSocket.emit("submit_answer", {
        sessionId: this.session_id,
        selected: index,
        token: this.playerId,
      });
    },
    startTimer() {
      if (this.timer) clearInterval(this.timer);
      this.timer = setInterval(() => {
        if (this.timeLeft > 0) {
          this.timeLeft--;
        } else {
          clearInterval(this.timer);
          if (this.currentStage === "answer") {
            // Move to result stage automatically when time runs out
            this.currentStage = "result";
          }
        }
      }, 1000);
    },
    nextQuestion() {
      this.currentStage = "question"; // Proceed to next question
      this.answerSubmitted = false; // Allow answering next question
    },
  },
  beforeUnmount() {
    if (this.timer) clearInterval(this.timer);
  },
  beforeRouteLeave(to, from, next) {
    const answer = window.confirm("Do you really want to exit the game?");
    if (answer) {
      next();
    } else {
      next(false);
    }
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
