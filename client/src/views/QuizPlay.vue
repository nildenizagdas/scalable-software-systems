<template>
  <div class="Quiz-container relative w-[90%] sm:w-[80%] md:w-[70] lg:w-2/3">
    <div v-if="currentStage != 'finished'" class="Topbar text-center">
      <h1>(?/??)</h1>
    </div>
    <div v-if="currentStage != 'finished'"
      class="Timer absolute top-30 -right-4 text-center font-krabby w-14 h-14 sm:w-20 sm:h-20"
      :style="{ color: timerColor }">
      <h2> {{ timeLeft }} </h2>
    </div>
    <div v-if="currentStage != 'finished'" class="Question text-xl text-center">
      <h6>{{ question.text }}</h6>
    </div>
    <div v-if="currentStage === 'answer' && !answerSubmitted"
      class="Answer_button grid grid-cols-2 gap-3 sm:gap-5 text-lg">

      <button class="button-1 relative h-24 w-full sm:h-48 sm:w-full" @click="submitAnswer(0)">
        <img src="../assets/Patric.png" alt="Patric"
          class="absolute left-2 bottom-0 button-image h-10 w-10 sm:h-16 sm:w-16"> {{ answer_options[0] }} </button>
      <button class="button-2 relative h-24 w-full sm:h-48 sm:w-full" @click="submitAnswer(1)">
        <img src="../assets/Gary.png" alt="Gary"
          class="absolute left-1 bottom-0 button-image h-10 w-10 sm:h-16 sm:w-16 pl-2"> {{ answer_options[1] }}
      </button>
      <button v-if="answer_options.length > 2" class="button-3 relative h-24 w-full sm:h-48 sm:w-full"
        @click="submitAnswer(2)">
        <img src="../assets/Spongebob.png" alt="Spongebob"
          class="absolute left-1 bottom-0 button-image h-10 w-10 sm:h-16 sm:w-16 pl-2"> {{ answer_options[2] }}
      </button>
      <button v-if="answer_options.length > 3" class="button-4 relative h-24 w-full sm:h-48 sm:w-full"
        @click="submitAnswer(3)">
        <img src="../assets/Plankton.png" alt="Plankton"
          class="absolute left-1 bottom-1 button-image h-10 w-10 sm:h-16 sm:w-16 pl-2"> {{ answer_options[3] }}
      </button>
    </div>
    <div class="flex justify-center" v-if="answerSubmitted && currentStage === 'answer'">
      <div class="main-body flex flex-col justify-center w-[90%] sm:w-3/4 md:w-1/2 lg:w-1/2 custom-shadow">
        <p class="font-krabby text-black font-bold text-2xl lg:text-3xl xl:text-4xl">Waiting for results...</p>
      </div>
    </div>

    <div v-if="currentStage === 'result'" class="flex justify-center">
      <UserScore :score="this.score" :totalScore="this.totalScore" :rank="this.rank"></UserScore>
    </div>
    <div v-if="currentStage === 'finished'" class="flex justify-center">
      <ScoreBoard :leaderboard="this.leaderboard"></ScoreBoard>
    </div>
  </div>
</template>


<script>
import { playerSocket } from "../socket";
import UserScore from "../components/UserScore.vue";
import ScoreBoard from "../components/ScoreBoard.vue";
import { getCookie } from "../helpers"


export default {
  name: 'QuizPlay',
  props: ['sessionId', 'playerName'],
  components: {
    UserScore,
    ScoreBoard,
  },
  data() {
    return {
      playerId: getCookie('playertoken'),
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
      timer: null,
    };
  },
  computed: {
    timerColor() {  // Change color to red if time left is less than 5 seconds
      return this.timeLeft < 6 ? 'red' : 'black';
    }
  },
  mounted() {
    this.initializeGameState();
    this.setupSocketListeners();
  },
  methods: {
    initializeGameState() {
      const savedState = localStorage.getItem('gameState');
      if (savedState) {
        const { currentStage, question, answer_options, timeLeft, answerSubmitted, score, totalScore } = JSON.parse(savedState);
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
      playerSocket.on('readTime', (data) => {
        this.currentStage = 'question';
        this.question = { text: data.question_text };
        this.timeLeft = data.read_time;
        this.answerSubmitted = false;
        this.saveGameState();
        this.startTimer();
      });

      playerSocket.on('Answer_time', (data) => {
        this.currentStage = 'answer';
        this.answer_options = data.answerText;
        this.timeLeft = data.answer_time;
        this.saveGameState();
        this.startTimer();
      });

      playerSocket.on('sessionEnded', (data) => {
        console.log(data.message);
        this.$router.push('/join/');
      });

      playerSocket.on('Result', (data) => {
        this.currentStage = 'result';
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
        playerSocket.emit('submit_answer', {
          sessionId: this.sessionId,
          answer: index,
          token: this.playerId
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
        totalScore: this.totalScore
      };
      localStorage.setItem('gameState', JSON.stringify(gameState));
    }
  },
  beforeUnmount() {
    playerSocket.off('readTime');
    playerSocket.off('Result');
    playerSocket.off('Answer_time');
    playerSocket.off('sessionEnded');

    if (this.timer) clearInterval(this.timer);
    localStorage.removeItem('gameState');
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
  margin-left: 20px;
  font-size: 30px;
  align-items: center;
  justify-content: center;
  box-shadow: 0 12px 16px 0 rgba(0, 0, 0, 0.272), 0 17px 50px 0 rgba(0, 0, 0, 0.19);
}

.Question {
  width: 100%;
  height: 200px;
  padding: 15px;
  background-color: white;
  border-bottom-left-radius: 10px;
  border-bottom-right-radius: 10px;
  margin-bottom: 30px;
  box-shadow: 5px 8px #888888;
  font-size: 40px;
}

.Answer_button button {
  border-radius: 10px;
  border: none;
  cursor: pointer;
  font-size: 16px;
  transition: background-color 0.3s;
  box-shadow: 0 12px 16px 0 rgba(0, 0, 0, 0.272), 0 17px 50px 0 rgba(0, 0, 0, 0.19);
}

/* Different button colors */
.button-1 {
  background-color: rgb(234, 167, 167);
}

.button-2 {
  background-color: rgb(112, 176, 235);
}

.button-3 {
  background-color: rgb(240, 227, 63);
}

.button-4 {
  background-color: rgb(64, 130, 109);
}

.Answer_button button:hover {
  filter: brightness(0.9);
}
</style>