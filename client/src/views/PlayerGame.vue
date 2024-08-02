<template>
  <QuizQuestionDisplay
    :answer_options="answer_options"
    :question_text="question.text"
    :question_index="question.index"
    :question_amount="question_amount"
    :time_left="timeLeft"
    :current_stage="currentStage"
    :leaderboard="leaderboard"
    :rank="rank"
    :score="score"
    :total_score="totalScore"
    :answer_submitted="answerSubmitted"
    :host_mode="false"
    @submitAnswer="handleSubmitAnswer"></QuizQuestionDisplay>
</template>

<script>
import { playerSocket } from "../socket";
import QuizQuestionDisplay from "../components/QuizQuestionDisplay.vue";
import { getCookie } from "../helpers";

export default {
  name: "PlayerGame",
  props: ["sessionId", "playerName"],
  components: {
    QuizQuestionDisplay,
  },
  data() {
    return {
      playerId: getCookie("playertoken"),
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
      question_amount: JSON.parse(localStorage.getItem("question_amount")),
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
        this.question = {
          text: data.question_text,
          index: data.index,
        };
        console.log("QUESTION", this.question);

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
          sessionId: this.sessionId,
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
    handleSubmitAnswer(index) {
      if (!this.answerSubmitted) {
        this.answerSubmitted = true;
        playerSocket.emit("submit_answer", {
          sessionId: this.sessionId,
          answer: index,
          token: this.playerId,
        });
      }
    },
  },
  beforeUnmount() {
    playerSocket.off("readTime");
    playerSocket.off("Result");
    playerSocket.off("Answer_time");
  },
};
</script>

<style></style>
