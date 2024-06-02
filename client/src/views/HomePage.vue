<template>
  <h2>Welcome to Quiz with us!</h2>
  <p>Try out these links:</p>
  <ul>
    <li><RouterLink to="/mine">Your quizzes</RouterLink></li>
    <li><RouterLink to="/create">Create a quiz</RouterLink></li>
    <li><RouterLink to="/user/damian">Damian's Quizzes</RouterLink></li>
    <li><RouterLink to="/user/damian/665c8db60071131d61ae8aa9">Damian's Quiz with ID '665c8db60071131d61ae8aa9'</RouterLink></li>
    <li><RouterLink to="/blablabla">Not existing site</RouterLink></li>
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
