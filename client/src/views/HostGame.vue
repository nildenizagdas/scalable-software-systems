<template>
  <QuizQuestionDisplay
    :answer_options="answer_options"
    :question_text="question.text"
    :question_index="question.index"
    :question_amount="question_amount"
    :time_left="timeLeft"
    :current_stage="currentStage"
    :leaderboard="leaderboard"
    :host_mode="true"
    :answer_distribution="answerDistribution"
    @toResult="handleToResult"
    @nextQuestion="handleNextQuestion">
  </QuizQuestionDisplay>
</template>

<script>
import { userSocket } from "../socket";
import { getCookie } from "../helpers";
import QuizQuestionDisplay from "../components/QuizQuestionDisplay.vue";

export default {
  name: "HostGame",
  props: {
    sessionId: String,
  },
  components: {
      QuizQuestionDisplay,
  },
  data() {
    return {
      userId: getCookie("token"),
      question: {},
      question_amount: JSON.parse(localStorage.getItem("HostedQuizQuestionAmount")),
      answer_options: [],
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
        this.question = { text: data.question_text, index: data.index };
        this.timeLeft = data.read_time;
        this.currentStage = "question";
        this.saveGameState();
        this.startTimer();
      });

      userSocket.on('answerSubmit', (data) => {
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
        this.currentStage = 'finished';
      });

      userSocket.on("error", (error) => {
        console.error("Received error from server:", error);
        alert(error.message);
      });
    },
    handleNextQuestion() {
      userSocket.emit("sendQuestion", { sessionId: this.sessionId });
      this.currentStage = "waiting"; // Optionally show a loading or waiting message
    },
    handleToResult() {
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
    localStorage.removeItem("HostedQuizQuestionAmount");
  },
};
</script>

<style scoped>

</style>
