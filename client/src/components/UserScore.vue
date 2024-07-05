<template>
  <div class="main-body">
    <p>Your Score: {{ post_score }}</p>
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
    };
  },
}
</script>
  
<style scoped>

</style>
  