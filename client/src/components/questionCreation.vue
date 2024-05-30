<template>
  <div class="question-creation">
    <!-- Question creation form -->
    <div>
      <label for="question">Question:</label>
      <input type="text" v-model="question" @input="updateQuestion" required>
    </div>
    <div>
      <label for="read_time">Read Time:</label>
      <input type="number" v-model="read_time" required/>
    </div>
    <div>
      <label for="answer_time">Answer Time:</label>
      <input type="number" v-model="answer_time" required/>
    </div>
    <!-- Add answer button -->
    <button @click="addAnswer">Add Answer</button>
    <!-- Answer creation form -->
    <div v-for="(answer, index) in answers" :key="index">
      <label for="text">Answer Text:</label>
      <input type="text" v-model="answer.text" @input="updateQuestion" required>
      <label for="isCorrect">Is Correct:</label>
      <input type="checkbox" v-model="answer.isCorrect" @change="updateQuestion">
    </div>
  </div>
</template>
 
<script>
  export default {
    props: ['questionItem'], //FIXME: this needs type verification
    data() {
      return {
        read_time: '',
        answer_time: '',
        question: '',
        answers: [{ text: '', isCorrect: false }]
      };
    },
    methods: {
      addAnswer() {
        this.answers.push({ text: '', isCorrect: false });
      },
      updateQuestion() {
        this.$emit('update:questionItem',
          {
          read_time: this.read_time,
          answer_time: this.answer_time,
          question: this.question,
          answers: this.answers
          }
        );
      }
    },
    mounted() {
      if (this.questionItem) {
        this.read_time = this.questionItem.read_time;
        this.answer_time = this.questionItem.answer_time;
        this.question = this.questionItem.question;
        this.answers = this.questionItem.answers;
      }
    }
  };
</script>
  
<style scoped>
.question-creation {
  border: 2px solid green;
}
</style>
  