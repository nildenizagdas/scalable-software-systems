<template>
  <div class="quiz-creation">
      <form @submit.prevent="addQuiz">
        <div>
          <label for="title">Title:</label>
          <input type="text" v-model="quiz.title" required>
        </div>
        <div>
          <label for="description">Description:</label>
          <textarea v-model="quiz.description" required></textarea>
        </div>

        <div v-for="(q, i) in quiz.Questionlist" :key="i">
          <questionCreation :questionItem="q" @update:questionItem="updateQuestion(i, $event)" />
        </div>

        <button @click.prevent="addQuestion">Add Question</button>
        <button type="submit">Submit Quiz</button>
      </form>
  </div>
</template>
  
<script>
import questionCreation from './questionCreation.vue';
import axios from "axios";

export default {
    data() {
      return {
        quiz: this.getEmptyQuiz(),
      };
    },
    components: {
        questionCreation
    },
    methods: {
      getEmptyQuiz() {
        return {
          title: '',
          description: '',
          Questionlist: [
            {
              read_time: 0,
              answer_time: 0,
              question: '',
              answers: [
                { text: '', isCorrect: false },
                { text: '', isCorrect: false }
              ]
            }
          ]
        };
      },
      updateQuestion(index, questionItem) {
        console.log("index:", index);
        console.log("frage:", questionItem);
        console.log("quiz gerade:", this.quiz);
        this.quiz.Questionlist[index] = questionItem;
      },
      addQuestion() {
        this.quiz.Questionlist.push({
          read_time: 0,
          answer_time: 0,
          question: '',
          answers: [
            { text: '', isCorrect: false },
            { text: '', isCorrect: false }
          ]
        });
      },
      async addQuiz(e) {
        e.preventDefault();
        console.log('Sending this quiz:', this.quiz);

        var username = this.getCookie('username');
        console.log("/api/" + username + "/createQuiz")
        const response = await axios.post("/api/" + username + "/createQuiz", this.quiz);
        console.log('Received this response:', response);
        alert('quiz added');
        this.quiz = this.getEmptyQuiz();
      },
      getCookie(name) {
        const value = `; ${document.cookie}`;
        const parts = value.split(`; ${name}=`);
        if (parts.length === 2) return parts.pop().split(';').shift();
      }
    }
};
</script>
  
<style scoped>
.quiz-creation {
  border: 2px solid black;
}
</style>
  