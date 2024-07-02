<template>
  <div class="game-container">
    <h1>Current Question</h1>
    <div v-if="currentStage === 'question'" class="question-section">
      <div class="question-text">{{ question.text }}</div>
      <div class="timer">Time left: {{ timeLeft }} seconds</div>
    </div>
    <div v-if="currentStage === 'answer'" class="answer-section">
      <div class="question-text">{{ question.text }}</div>
      <ul class="answers-list">
        <li v-for="(answer, index) in answers" :key="index">
          {{ answer }}
        </li>
      </ul>
      <div class="timer">Time left to answer: {{ timeLeft }} seconds</div>
    </div>
    <div v-if="currentStage === 'result'" class="result-section">
      <!-- Display leaderboard or results here -->
      <h2>Results</h2>
      <!-- Assuming rank is an array or object you can loop through -->
      <ul>
        <li v-for="(item, index) in rank" :key="index">
          {{ item.name }}: {{ item.score }}
        </li>
      </ul>
      <button @click="nextQuestion">Next Question</button>
    </div>
  </div>
</template>

<style scoped>
.game-container {
  font-family: 'Arial', sans-serif;
  text-align: center;
}

.question-section, .answer-section, .result-section {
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

button {
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  background-color: #4CAF50;
  color: white;
  cursor: pointer;
  margin-top: 20px;
}

button:hover {
  background-color: #45a049;
}
</style>


  <script>
  import { userSocket } from "../socket";

  export default {
    name: 'HostGame',
    props: ['sessionId'],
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
      userSocket.on('newQuestion', (data) => {
        this.question = { text: data.question_text };
        this.timeLeft = data.read_time;
        this.currentStage = 'question';
        this.startTimer();
      });

      userSocket.on('newAnswers', (data) => {
        this.currentStage = 'answer';
        this.timeLeft = data.answer_time;
        this.answers =data.answer_text
        this.startTimer();
      });

      userSocket.on('Result', (data) => {
        this.currentStage = 'result';
        this.rank=data.rank
      });

      userSocket.on("error", (error) => {
        console.error("Received error from server:", error);
        alert(error.message);
      });
    },
    methods: {
      nextQuestion() {
        userSocket.emit('sendQuestion', { sessionId: this.sessionId });
        this.currentStage = 'waiting'; // Optionally show a loading or waiting message
      },
      startTimer() {
        if (this.timer) clearInterval(this.timer);
        this.timer = setInterval(() => {
          if (this.timeLeft > 0) {
            this.timeLeft -= 1;
          } else {
            clearInterval(this.timer);
            if (this.currentStage === 'question') {
              userSocket.emit('showAnswerOptions', { sessionId: this.sessionId });
            } else if (this.currentStage === 'answer') {
              userSocket.emit('showResult', { sessionId: this.sessionId });
            }
          }
        }, 1000);
      }
    },
    beforeUnmount() {
      if (this.timer) clearInterval(this.timer);
    }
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
    