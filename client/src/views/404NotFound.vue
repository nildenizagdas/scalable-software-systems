<template>
  <h2>404 not found</h2>
  <i>{{ $route.params.pathMatch }}</i> does not exist
</template>


<script>
export default {
  name: '404NotFound',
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
