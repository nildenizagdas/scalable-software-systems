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
      <div v-if="!answerSubmitted">
        <!-- Show buttons only if no answer has been submitted -->
        <ul class="answers-list">
          <button
            v-for="(answer, index) in answer_options"
            :key="index"
            @click="submitAnswer(index)">
            {{ answer }}
          </button>
        </ul>
      </div>
      <div class="timer">Time left to answer: {{ timeLeft }} seconds</div>
      <div v-if="answerSubmitted">Waiting for results...</div>
    </div>

    <!-- Results Stage -->
    <div v-if="currentStage === 'result'" class="result-section">
      <h2>Results</h2>
      <!-- Display player's score and total score -->
      <div class="score-display">
        <p>
          Your Score for This Question:
          <strong>{{ score }}</strong>
        </p>
        <p>
          Your Total Score:
          <strong>{{ totalScore }}</strong>
        </p>
        <p v-if="score > 0" class="correct-answer">You answered correctly!</p>
        <p v-else class="incorrect-answer">Incorrect answer.</p>
      </div>
    </div>
  </div>
</template>

<script>
import { playerSocket } from "../socket";

export default {
  name: "PlayerGame",
  props: {
    session_id: String,
  },
  data() {
    return {
      // remove the quotes from playerId
      playerId: localStorage.getItem("playerId")?.replace(/"/g, ""),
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
      answerSubmitted: false,
      timer: null,
    };
  },
  mounted() {
    this.initializeGameState();
    this.setupSocketListeners();
  },
  methods: {
    initializeGameState() {
      const savedState = localStorage.getItem("gameState");
      if (savedState) {
        const {
          currentStage,
          question,
          answer_options,
          timeLeft,
          answerSubmitted,
          score,
          totalScore,
        } = JSON.parse(savedState);
        this.currentStage = currentStage;
        this.question = question;
        this.answer_options = answer_options;
        this.timeLeft = timeLeft;
        this.answerSubmitted = answerSubmitted;
        this.score = score;
        this.totalScore = totalScore;
        this.startTimer();
      }
    },
    setupSocketListeners() {
      playerSocket.on("readTime", (data) => {
        this.currentStage = "question";
        this.question = { text: data.question_text };
        this.timeLeft = data.read_time;
        this.answerSubmitted = false;
        this.saveGameState();
        this.startTimer();
      });

      playerSocket.on("Answer_time", (data) => {
        this.currentStage = "answer";
        this.answer_options = data.answerText;
        this.timeLeft = data.answer_time;
        this.saveGameState();
        this.startTimer();
      });

      playerSocket.on("sessionEnded", (data) => {
        console.log(data.message);
        this.$router.push("/join/");
      });

      playerSocket.on("Result", (data) => {
        this.currentStage = "result";
        this.leaderboard = data.leaderboard;
        this.answerDistribution = data.answerDistribution;
        this.correctAnswers = data.correct_answers;
        this.score = data.score;
        this.rank = data.rank;
        this.totalScore = data.total_score;
        this.saveGameState();
      });

      playerSocket.on("error", (error) => {
        console.error("Received error from server:", error);
        alert(error.message);
      });
    },
    submitAnswer(index) {
      if (!this.answerSubmitted) {
        this.answerSubmitted = true;
        playerSocket.emit("submit_answer", {
          sessionId: this.session_id,
          answer: index,
          token: this.playerId,
        });
        this.saveGameState();
      }
    },
    startTimer() {
      if (this.timer) clearInterval(this.timer);
      this.timer = setInterval(() => {
        if (this.timeLeft > 0) {
          this.timeLeft--;
          this.saveGameState();
        } else {
          clearInterval(this.timer);
          // No need to change stage manually, let server trigger the next stage
        }
      }, 1000);
    },
    saveGameState() {
      const gameState = {
        currentStage: this.currentStage,
        question: this.question,
        answer_options: this.answer_options,
        timeLeft: this.timeLeft,
        answerSubmitted: this.answerSubmitted,
        score: this.score,
        totalScore: this.totalScore,
      };
      localStorage.setItem("gameState", JSON.stringify(gameState));
    },
  },
  beforeUnmount() {
    playerSocket.off("readTime");
    playerSocket.off("Result");
    playerSocket.off("Answer_time");
    playerSocket.off("sessionEnded");

    if (this.timer) clearInterval(this.timer);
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
.incorrect-answer {
  color: red;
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
