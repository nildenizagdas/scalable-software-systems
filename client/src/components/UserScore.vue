<template>
  <div class="main-body flex flex-col justify-center w-[90%] sm:w-3/4 md:w-1/2 lg:w-1/2 custom-shadow">
      <p v-if="score > 0" class="font-krabby text-green-600 font-bold text-2xl lg:text-3xl xl:text-4xl">Correct Answer</p>
      <p v-else class="font-krabby text-red-600 font-bold text-2xl lg:text-3xl xl:text-4xl">Wrong answer</p>
    <div class="relative flex items-baseline justify-center">
      <p class="text-2xl lg:text-3xl xl:text-4xl font-bold font-krabby">Your Score: &nbsp;</p>
      <p class="text-2xl lg:text-3xl xl:text-4xl font-bold text-blue-900"> {{ pre_score }} </p>
      <transition name="score-animation">
        <p
          v-if="showScoreAnimation !== null"
          :key="scoreChangeKey"
          class="absolute left-full sm:ml-6 text-2xl lg:text-3xl xl:text-4xl font-bold"
          :class="scoreChangeClass"
          style="width: 50px;"
        >
          {{ showScoreAnimation === true ? `+${score}` : '0' }}
        </p>
      </transition>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    score: Number,
    total_score: Number,
    rank: Number,
  },
  data() {
    return {
      pre_score: this.total_score - this.score,
      showScoreAnimation: null,
      scoreChangeKey: 0,
      animationIncrement: 11, // Sets the speed of score increase animation
    };
  },
  computed: {
    scoreChangeClass() {
      return this.showScoreAnimation === true ? 'text-green-600' : 'text-red-600';
    },
  },
  mounted() {
    this.startAnimationSequence();
  },
  methods: {
    startAnimationSequence() {

      // Show the score change indicator after 1 second
      setTimeout(() => {
        if (this.total_score !== this.pre_score) {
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
      let start = this.pre_score + 1; // Start from previous score + 1
      const end = this.total_score;
      const stepTime = Math.max(20, Math.floor(1000 / (end - start))); // Animation duration of up to 1 second

      const timer = setInterval(() => {
        this.pre_score = start;
        if (start >= end) {
          clearInterval(timer);
        }
        if (start + this.animationIncrement+1 >= end) {
          start++
        } else {
          start += this.animationIncrement;
        }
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
</style>
