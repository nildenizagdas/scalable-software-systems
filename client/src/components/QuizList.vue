<template>
  <div class="quiz-list p-4">
    <input
      v-model="searchQuery"
      type="text"
      placeholder="Search quizzes..."
      class="search-bar mb-4 p-2 border-2 border-blue-500 rounded-lg w-full" />

    <!-- bubble animation COVERS THE WHOLE SCREEN -->
    <img
      class="bubbles-animation"
      loading="lazy"
      src="../assets/Spongebob Bubble Transition.gif" />

    <!-- Show quizzes or if error message if timed out -->
    <div
      v-if="timedOut"
      class="error-message text-center text-red-500 text-lg font-krabby">
      No quizzes found.
    </div>
    <div v-else class="flex flex-wrap justify-center">
      <div
        v-for="quiz in filteredQuizzes"
        :key="quiz._id"
        class="quiz p-4 m-2 bg-yellow-200 rounded-xl cursor-pointer hover:bg-yellow-300 shadow-md w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/4 flex flex-col items-center text-center">
        <div
          @click="openQuiz(quiz._id, quiz.creator_name)"
          class="quiz-content w-full">
          <h3
            class="quiz-title text-2xl text-blue-800 mb-2 truncate font-krabby">
            {{ quiz.title ? truncateText(quiz.title, 30) : "" }}
          </h3>
          <p class="quiz-description mb-3 truncate">
            {{ quiz.description ? truncateText(quiz.description, 100) : "" }}
          </p>
        </div>
        <span
          @click="goToUserPage(quiz.creator_name)"
          class="quiz-creator text-lg text-teal-600 truncate cursor-pointer transition-colors duration-300 hover:text-green-800 font-krabby">
          <u>
            {{ quiz.creator_name ? truncateText(quiz.creator_name, 20) : "" }}
          </u>
        </span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "QuizList",
  props: {
    quizzes: Array,
  },
  data() {
    return {
      searchQuery: "",
      timedOut: false,
      shouldShowQuizzes: false,
    };
  },
  computed: {
    filteredQuizzes() {
      return this.quizzes.filter((quiz) =>
        quiz.title.toLowerCase().includes(this.searchQuery.toLowerCase())
      );
    },
  },
  mounted() {
    // Wait for 3 seconds before showing "No quizzes found" message
    setTimeout(() => {
      if (this.quizzes.length === 0) {
        this.timedOut = true;
      }
    }, 3000);
  },
  methods: {
    openQuiz(quizId, creator_name) {
      // Redirect to quiz page
      this.$router.push(`/user/${creator_name}/${quizId}`);
    },
    goToUserPage(creator_name) {
      // Redirect to user's page
      this.$router.push(`/user/${creator_name}/`);
    },
    truncateText(text, maxLength) {
      if (text.length > maxLength) {
        return text.slice(0, maxLength) + "...";
      } else {
        return text;
      }
    },
  },
};
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Krabby+Patty&display=swap");

.bubbles-animation {
  position: fixed;
  top: 0;
  left: 0;
  min-width: 1920px; /* Preserve aspet ratio */
  min-height: 1080px;
  pointer-events: none; /* Not clickable */
}

.quiz-title,
.quiz-description,
.quiz-creator {
  max-width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.quiz {
  box-sizing: border-box;
  min-width: 250px; /* Mindestbreite der Quiz-Box */
}

.quiz-content {
  cursor: pointer;
}

.quiz-creator {
  transition: color 0.3s ease;
}

.quiz-creator:hover {
  color: #13442a; /* Dunkelgrüne Farbe */
}
</style>
