<template>
  <div class="quiz-list">
    <div v-for="quiz in quizzes" :key="quiz._id" class="quiz" @click="openQuiz(quiz._id, quiz.creator)">
      <h3>{{ quiz.title }}</h3>
      {{ quiz.description }}
      <span class="quiz-creator">
        <u>{{ quiz.creator }}</u>
      </span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'QuizList',
  props: {
    quizzes: []
  },
  methods: {
    openQuiz(quiz_id, creator) {
      this.$router.push('/user/' + creator + '/' + quiz_id);
    }
  }
}
</script>

<style scoped>
.quiz-list {
  padding: 0;
  display: flex;
  flex-wrap: wrap;
}

.quiz-list h2 {
  text-align: center;
}

.quiz-creator {
  float: right;

}

.quiz-list .quiz {
  width: 40%;
  padding: 10px;
  margin: 7px;
  border-radius: 10px;
  background-color: #f9f9f9;
  cursor: pointer;
}

.quiz-list .quiz:hover {
  background-color: #f1f1f1;
}

.quiz-list .quiz:last-child {
  border-bottom: none;
}

</style>
