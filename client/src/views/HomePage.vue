<template>
  <div id="app">
    <div class="button-container">
    <RoundButton> Play Quiz </RoundButton>
    <RoundButton> Create Quiz </RoundButton>
    </div>
  </div>
  <QuizList :quizzes="quizzes"></QuizList>
</template>


<script>
import axios from "axios";
import QuizList from '../components/QuizList.vue';
import RoundButton from '../components/RoundButton.vue';


export default {
  name: 'HomePage',
  components: {
    QuizList,
    RoundButton
  },
  data() { 
    return {
      quizzes: [],
    }
  },
  async mounted() {
    try {
      const response = await axios.get("/api/allQuizzes");
      console.log(response)
      this.quizzes = response.data;
    } catch (error) {
      console.error(error);
    }
  }
}
</script>


<style scoped>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  text-align: center;
  color: #2c3e50;
  margin-top: -100px;
}
@font-face {
  font-family: 'Spongebob';
  src: url('@/assets/font/SpongeboyRegular-gx2n6.otf') format('opentype');
  font-weight: normal;
  font-style: normal;
}
.Roundbutton {
  width: 256px; /* Fixed width */
  height: 80px; /* Fixed height */
  font-size: 25px;
  font-family: 'Spongebob', sans-serif;
  color: rgb(255, 255, 255);
  background-color: #dcd800;
  border: none;
  border-radius: 20px; /* round edge */
  cursor: pointer;
  transition: background-color 0.3s ease;
}
.Roundbutton:hover {
  background-color: #eee783;
}
.button-container {
  display: flex;
  justify-content: center; /* Center horizontally */
  align-items: center; /* Center vertically */
  gap: 100px; /* Space between the buttons */
}
</style>
