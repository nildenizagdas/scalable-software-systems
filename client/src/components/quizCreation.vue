<template>
    <div class="main">
      <input type="text" v-model="title" placeholder="Enter quiz title here">
      <questionCreation v-model:propValue="descriptionValue"></questionCreation>
      <p>{{ descriptionValue }}</p>
      <button class="submit-button" @click="addQuiz">Add Quiz</button>
    </div>
</template>
  
<script>
import questionCreation from './questionCreation.vue';
import axios from "axios";

  export default {

    data() {
      return {
        title: '',
        descriptionValue: ''
      };
    },
    components: {
        questionCreation
    },
    methods: {
      async addQuiz(e) {
        e.preventDefault();
        await axios.post("api/Quiz/", {
          title: this.title,
          description: this.descriptionValue
        });
        this.title = "";
        this.descriptionValue = "";
      }
    }
  };
</script>
  
<style scoped>
</style>
  