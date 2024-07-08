<template>
  <div class="Quiz-container relative w-[90%] sm:w-[80%] md:w-[70] lg:w-1/2">
    <div class="Topbar text-center">
        <h1>(?/??)</h1>
    </div>
    <div class="Timer absolute top-30 -right-4 text-center font-krabby w-14 h-14 sm:w-20 sm:h-20">
        <h2> {{ timeLeft }} </h2>
    </div>
    <div class="Question text-xl">
        <h6> {{ question.text }} </h6>
    </div>
    <div v-if="currentStage === 'answer' && !answerSubmitted" class="Answer_button grid grid-cols-2 gap-3 sm:gap-5 text-lg">
      
        <button class="button-1 relative h-24 w-full sm:h-48 sm:w-full" @click="submitAnswer(0)">
            <img src="../assets/Patric.png" alt="Patric" class="absolute left-2 bottom-0 button-image h-10 w-10 sm:h-16 sm:w-16"> {{answer_options[0]}} </button>
        <button class="button-2 relative h-24 w-full sm:h-48 sm:w-full" @click="submitAnswer(1)">
            <img src="../assets/Gary.png" alt="Gary" class="absolute left-1 bottom-0 button-image h-10 w-10 sm:h-16 sm:w-16 pl-2"> {{answer_options[1]}} </button>
        <button v-if="answer_options.length > 2" class="button-3 relative h-24 w-full sm:h-48 sm:w-full" @click="submitAnswer(2)">
            <img src="../assets/Spongebob.png" alt="Spongebob" class="absolute left-1 bottom-0 button-image h-10 w-10 sm:h-16 sm:w-16 pl-2"> {{answer_options[2]}} </button>
        <button v-if="answer_options.length > 3" class="button-4 relative h-24 w-full sm:h-48 sm:w-full" @click="submitAnswer(3)">
            <img src="../assets/Plankton.png" alt="Plankton" class="absolute left-1 bottom-1 button-image h-10 w-10 sm:h-16 sm:w-16 pl-2"> {{answer_options[3]}} </button>
    </div>
    <div v-if="answerSubmitted">Waiting for results...</div>

    <div v-if="currentStage === 'result'" class="result-section">
      <div class="flex justify-center h-screen w-full">
        <div class="grid grid-col-1 w-full place-items-center">
          <UserScore :username="playerId" :score="score" :total_score="totalScore" :pos="rank"/>
          <ScoreBoard :leaderboard="leaderboard"/>
        </div>
      </div>

  <h2>Results</h2>
  <!-- Display player's score and total score -->
  <div class="score-display">
          <p>Your Score for This Question: <strong>{{ score }}</strong></p>
      <p>Your Total Score: <strong>{{ totalScore }}</strong></p>
        <p v-if="score > 0" class="correct-answer">You answered correctly!</p>
        <p v-else class="incorrect-answer">Incorrect answer.</p>
      </div>
    </div>
  </div>
</template>


<script>
import { playerSocket } from "../socket";
import UserScore from "../components/UserScore.vue";
import ScoreBoard from "../components/ScoreBoard.vue";

export default {
  name: 'QuizPlay',
  props: ['sessionId', 'playerName'],
  components: {
    UserScore,
    ScoreBoard,
  },
  data() {
    return {
      playerId: this.$route.query.playerId,
      question: {},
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
      this.question = { text: data.question_text };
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

    playerSocket.on("error", (error) => {
      console.error("Received error from server:", error);
      alert(error.message);
    });
  },  
  methods: {
    submitAnswer(index) {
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

    if (this.timer) clearInterval(this.timer);
  }
};
</script>


<style>

.Quiz-container {
  display: flex;
  flex-direction: column;
}

.Topbar {
  width: 80px;
  background-color: rgba(97, 176, 97, 0.909);
  border-top-right-radius: 10px;
  border-top-left-radius: 10px;
  font-size: 20px;
}

.Timer {
  background-color: #c6bebe;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  margin-left: 20px;
  font-size: 30px;
  align-items: center;
  justify-content: center;
  box-shadow: 0 12px 16px 0 rgba(0, 0, 0, 0.272), 0 17px 50px 0 rgba(0,0,0,0.19);
}

.Question {
    align-items: center;
    width: 100%;
    height: 200px;
    padding: 15px;
    background-color: white;
    border-bottom-left-radius: 10px;
    border-bottom-right-radius: 10px;
    text-align: justify;
    margin-bottom: 30px;
    box-shadow: 5px 8px #888888;
}

.Answer_button button {  
  border-radius: 10px;
  border: none;
  cursor: pointer;
  font-size: 16px;
  transition: background-color 0.3s;
  box-shadow: 0 12px 16px 0 rgba(0, 0, 0, 0.272), 0 17px 50px 0 rgba(0,0,0,0.19);
}

/* Different button colors */
.button-1 {
  background-color: rgb(234, 167, 167);
}

.button-2 {
  background-color: rgb(112, 176, 235);
}

.button-3 {
  background-color: rgb(240,227,63);
}

.button-4 {
  background-color: rgb(64,130,109);
}

.Answer_button button:hover {
    filter: brightness(0.9);
}

</style>
