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
    @submitAnswer="handleSubmitAnswer">
  </QuizQuestionDisplay>
</template>
  
  <script>
  import { playerSocket } from "../socket";
  import QuizQuestionDisplay from "../components/QuizQuestionDisplay.vue";
  
  export default {
    name: 'PlayerGame',
    props: ['sessionId', 'playerName'],
    components: {
      QuizQuestionDisplay,
    },
    data() {
      return {
        playerId: JSON.parse(localStorage.getItem('playerId')),
        question: {},
        question_amount: JSON.parse(localStorage.getItem('HostedQuizQuestionAmount')),
        answer_options: [],
        timeLeft: 0,
        answerDistribution: [],
        correctAnswers: [],
        leaderboard: [],
        rank: 0,
        score: 0,
        totalScore: 0,
        currentStage: 'question',
        answerSubmitted: false,
      };
    },
    mounted() {
      playerSocket.on('readTime', (data) => {
        this.currentStage = 'question';
        this.question = { text: data.question_text, index:data.index };
        this.timeLeft = data.read_time;
        this.startTimer();
        this.answerSubmitted = false; // Allow answering for a new question
      });
  
      playerSocket.on('Answer_time', (data) => {
        this.currentStage = 'answer';
        this.answer_options = data.answerText;
        this.timeLeft = data.answer_time;
        this.startTimer();
      });
  
      playerSocket.on('Result', (data) => {
        this.currentStage = 'result';
        this.leaderboard = data.leaderboard;
        this.answerDistribution = data.answerDistribution;
        this.correctAnswers = data.correct_answers;
        this.score = data.score; // Used to display if the answer was correct
        this.rank = data.rank;
        this.totalScore = data.total_score;
      });
  
      playerSocket.on("sessionEnded", (data) => {
        console.log(data.message);
        this.currentStage = 'finished';
      });
  
      playerSocket.on("error", (error) => {
        console.error("Received error from server:", error);
        alert(error.message);
      });
    },
    methods: {
      handleSubmitAnswer(index) {
        if (!this.answerSubmitted) {
          this.answerSubmitted = true;
          playerSocket.emit('submit_answer', {
            sessionId: this.sessionId,
            answer: index,
            token: this.playerId
          });
        }
      },
      startTimer() {
        if (this.timer) clearInterval(this.timer);
        this.timer = setInterval(() => {
          if (this.timeLeft > 0) {
            this.timeLeft--;
          } else {
            clearInterval(this.timer);
            // No need to change stage manually, let server trigger the next stage
          }
        }, 1000);
      },
    },
    beforeUnmount() {
      playerSocket.off('readTime')
      playerSocket.off('Result');
      playerSocket.off('Answer_time');
      localStorage.removeItem("HostedQuizQuestionAmount");
    }
  };
  </script>
  
  
  <style>
  </style>
  