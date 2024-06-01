<template>
  <h2>Welcome to Quiz with us!</h2>
  <p>Try out these links:</p>
  <ul>
    <li><a href="/mine">Your quizzes</a></li>
    <li><a href="/user/damian2">Quizze von Damian 2</a></li>
    <li><a href="/user/damian2/quiz_id_bla">Quiz Nr ... von Damian 2</a></li>
  </ul>
</template>


<script>
export default {
  name: 'HomePage',
}
</script>


<style scoped>
.quiz-list {
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 4px;
  max-width: 400px;
  margin: 0 auto;
}

.quiz-list h2 {
  text-align: center;
}

.quiz-list ul {
  list-style-type: none;
  padding: 0;
}

.quiz-list li {
  padding: 10px;
  border-bottom: 1px solid #ddd;
}

.quiz-list li:last-child {
  border-bottom: none;
}
</style>
