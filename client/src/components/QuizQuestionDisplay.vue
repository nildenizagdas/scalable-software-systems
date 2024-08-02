<template>
  <div class="Quiz-container relative w-[90%] sm:w-[80%] md:w-[70] lg:w-2/3">
    <div
      v-if="
        current_stage === 'finished' ||
        (host_mode === true && current_stage === 'result')
      "
      class="flex justify-center">
      <ScoreBoard :leaderboard="this.leaderboard"></ScoreBoard>
    </div>

    <div v-if="current_stage != 'finished'" class="Topbar text-center mt-3">
      <h1>({{ question_index }}/{{ question_amount }})</h1>
    </div>

    <div
      v-if="current_stage != 'finished'"
      class="Question text-md sm:text-xl md:text-2xl text-center relative">
      <h6 class="pl-8 pr-8 leading-snug">{{ question_text }}</h6>
      <div
        v-if="current_stage != 'finished' && current_stage != 'displayOnly'"
        class="Timer absolute -top-5 -right-4 sm:-top-10 sm:-right-10 text-center font-krabby w-14 h-14 sm:w-20 sm:h-20"
        :style="{ color: timerColor }">
        <h2>{{ time_left }}</h2>
      </div>
    </div>
    <div
      v-if="
        (current_stage === 'answer' && !answer_submitted) ||
        (host_mode && current_stage === 'result') ||
        current_stage === 'displayOnly'
      "
      class="Answer_button grid grid-cols-2 gap-3 sm:gap-5">
      <button
        class="button-1 relative h-24 w-full sm:h-48 sm:w-full"
        @click="submitAnswer(0)">
        <img
          src="../assets/Patric.png"
          alt="Patric"
          class="absolute left-2 bottom-0 button-image h-10 w-10 sm:h-16 sm:w-16" />
        {{ answer_options[0] }}
        <p
          v-if="
            (host_mode && current_stage === 'result') ||
            current_stage === 'displayOnly'
          "
          class="absolute bottom-1 right-2 text-sm sm:text-lg md:text-xl text-gray-800 font-bold">
          Selected by {{ answer_distribution[0] }}
        </p>
      </button>

      <button
        class="button-2 relative h-24 w-full sm:h-48 sm:w-full"
        @click="submitAnswer(1)">
        <img
          src="../assets/Gary.png"
          alt="Gary"
          class="absolute left-1 bottom-0 button-image h-10 w-10 sm:h-16 sm:w-16 pl-2" />
        {{ answer_options[1] }}
        <p
          v-if="
            (host_mode && current_stage === 'result') ||
            current_stage === 'displayOnly'
          "
          class="absolute bottom-1 right-2 text-sm sm:text-lg md:text-xl text-gray-800 font-bold">
          Selected by {{ answer_distribution[1] }}
        </p>
      </button>

      <button
        v-if="answer_options.length > 2"
        class="button-3 relative h-24 w-full sm:h-48 sm:w-full"
        @click="submitAnswer(2)">
        <img
          src="../assets/Spongebob.png"
          alt="Spongebob"
          class="absolute left-1 bottom-0 button-image h-10 w-10 sm:h-16 sm:w-16 pl-2" />
        {{ answer_options[2] }}
        <p
          v-if="
            (host_mode && current_stage === 'result') ||
            current_stage === 'displayOnly'
          "
          class="absolute bottom-1 right-2 text-sm sm:text-lg md:text-xl text-gray-800 font-bold">
          Selected by {{ answer_distribution[2] }}
        </p>
      </button>

      <button
        v-if="answer_options.length > 3"
        class="button-4 relative h-24 w-full sm:h-48 sm:w-full"
        @click="submitAnswer(3)">
        <img
          src="../assets/Plankton.png"
          alt="Plankton"
          class="absolute left-1 bottom-1 button-image h-10 w-10 sm:h-16 sm:w-16 pl-2" />
        {{ answer_options[3] }}
        <p
          v-if="
            (host_mode && current_stage === 'result') ||
            current_stage === 'displayOnly'
          "
          class="absolute bottom-1 right-2 text-sm sm:text-lg md:text-xl text-gray-800 font-bold">
          Selected by {{ answer_distribution[3] }}
        </p>
      </button>
    </div>
    <div
      class="flex justify-center"
      v-if="answer_submitted && current_stage === 'answer' && !host_mode">
      <div
        class="main-body flex flex-col justify-center w-[90%] sm:w-3/4 md:w-1/2 lg:w-1/2 custom-shadow">
        <p
          class="font-krabby text-black font-bold text-2xl lg:text-3xl xl:text-4xl">
          Waiting for results...
        </p>
      </div>
    </div>

    <div
      v-if="current_stage === 'result' && !host_mode"
      class="flex justify-center">
      <UserScore
        :score="this.score"
        :total_score="this.total_score"
        :rank="this.rank"></UserScore>
    </div>

    <div v-if="current_stage === 'answer' && host_mode">
      <button
        @click="toResult"
        class="mt-4 mb-4 text-lg sm:text-xl md:text-2xl bg-yellow-300 text-gray-600 hover:bg-yellow-400 font-bold py-6 px-10 rounded">
        Skip to Result
      </button>
    </div>

    <div v-if="current_stage === 'result' && host_mode">
      <button
        @click="nextQuestion"
        class="mt-4 mb-4 text-lg sm:text-xl md:text-2xl bg-yellow-300 text-gray-600 hover:bg-yellow-400 font-bold py-6 px-10 rounded">
        Next Question
      </button>
    </div>
  </div>
</template>

<script>
import UserScore from "./UserScore.vue";
import ScoreBoard from "./ScoreBoard.vue";

export default {
  name: "QuizQuestionDisplay",
  props: {
    answer_options: Array,
    question_text: String,
    question_index: Number,
    question_amount: Number,
    time_left: Number,
    current_stage: String,
    leaderboard: Array,
    rank: Number,
    score: Number,
    total_score: Number,
    answer_submitted: Boolean,
    host_mode: Boolean,
    answer_distribution: Array,
  },
  components: {
    UserScore,
    ScoreBoard,
  },
  data() {
    return {};
  },
  computed: {
    timerColor() {
      // Change color to red if time left is less than 5 seconds
      return this.time_left < 6 ? "red" : "black";
    },
  },
  methods: {
    submitAnswer(index) {
      if (
        !this.answer_submitted &&
        !this.host_mode &&
        this.current_stage != "displayOnly"
      ) {
        this.$emit("submitAnswer", index);
      }
    },
    nextQuestion() {
      this.$emit("nextQuestion");
    },
    toResult() {
      this.$emit("toResult");
    },
  },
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
  box-shadow: 0 12px 16px 0 rgba(0, 0, 0, 0.272),
    0 17px 50px 0 rgba(0, 0, 0, 0.19);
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
}

.Answer_button button {
  border-radius: 10px;
  border: none;
  cursor: pointer;
  transition: background-color 0.3s;
  box-shadow: 0 12px 16px 0 rgba(0, 0, 0, 0.272),
    0 17px 50px 0 rgba(0, 0, 0, 0.19);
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
