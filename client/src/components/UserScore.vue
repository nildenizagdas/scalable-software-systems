<template>
  <div class="main-body flex flex-col items-center justify-center w-[90%] sm:w-3/4 md:w-1/2 lg:w-1/2">
    <div class="relative flex items-baseline justify-center">
      <p class="text-2xl lg:text-3xl xl:text-4xl font-bold font-krabby">Your Score: &nbsp;</p>
      <p class="text-2xl lg:text-3xl xl:text-4xl font-bold text-blue-900"> {{ displayScore }} </p>
      <transition name="score-animation">
        <p
          v-if="showScoreAnimation !== null"
          :key="scoreChangeKey"
          class="absolute left-full ml-4 sm:ml-6 text-2xl lg:text-3xl xl:text-4xl font-bold"
          :class="scoreChangeClass"
          style="width: 50px;"
        >
          {{ showScoreAnimation === true ? `+${question_score}` : '0' }}
        </p>
      </transition>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      username: "nutzer123",
      previous_score: 1202,
      post_score: 1402,
      question_score: 200,
      position: 6,
      displayScore: 1202,
      showScoreAnimation: null,
      scoreChangeKey: 0,
    };
  },
  computed: {
    scoreChange() {
      return this.post_score - this.previous_score;
    },
    scoreChangeClass() {
      return this.showScoreAnimation === true ? 'text-green-500' : 'text-red-500';
    },
  },
  mounted() {
    this.startAnimationSequence();
  },
  methods: {
    startAnimationSequence() {
      // Display the previous score
      this.displayScore = this.previous_score;

      // Show the score change indicator after 1 second
      setTimeout(() => {
        if (this.post_score !== this.previous_score) {
          this.showScoreAnimation = true;

          // Delay before starting score increment animation
          setTimeout(() => {
            this.animateScore();
          }, 2500); // Adjust delay time as needed
        } else {
          this.showScoreAnimation = false;
        }

        // Hide the score change indicator after 1.5 seconds
        setTimeout(() => {
          this.showScoreAnimation = null; // Reset animation state
          this.scoreChangeKey += 1; // Force transition re-render
        }, 2200);

      }, 1000);
    },
    animateScore() {
      let start = this.previous_score + 1; // Start from previous score + 1
      const end = this.post_score;
      const stepTime = Math.max(1, Math.floor(1000 / (end - start))); // Animation duration of up to 1 second

      const timer = setInterval(() => {
        this.displayScore = start;
        if (start >= end) {
          clearInterval(timer);
        }
        start++;
      }, stepTime);
    },
  },
};
</script>

<style scoped>
.score-animation-enter-active {
  animation: scoreAnimation 1s forwards;
}

.score-animation-leave-active {
  animation: scoreExitAnimation 1s forwards;
}

@keyframes scoreAnimation {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes scoreExitAnimation {
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(-40px);
  }
}

.text-green-500 {
  color: green;
}

.text-red-500 {
  color: red;
}
</style>
