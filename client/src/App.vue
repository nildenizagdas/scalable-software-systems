<template>
<div class="main">
    <h3>Quiz</h3>

    <form class="form" >
    <input class="input" v-model="title" type="text" name="name" placeholder="Enter quiz" />
    <br />
    <input class="input" v-model="description" type="text" name="description"  placeholder="Enter Description" />
    <br />
    <button class="submit-button" @click="addQuiz">Add Quiz</button>
    </form>
    <div class="todo-container">
    <ul>
        <li v-for="(quiz, i) in quizzes" :key="quiz._id">
        <div class="todo">
        <span class="todo-name">{{ quiz.title }}</span>
        <span class="todo-description">{{ quiz.description }}</span>
        </div>
        <button class="delete-btn" @click="removeTodo(quiz, i)">DELETE QUIZ</button>
        </li>
    </ul>
    </div>
    </div>
</template>

<script>
import axios from "axios";
// import HelloWorld from './components/HelloWorld.vue'

export default {
  name: "App",
  data() {
    return {
      quizzes: [],
      description: "",
      title: "",
    };
  },
  async mounted() {
    const response = await axios.get("api/Quiz/");
    this.quizzes = response.data;
  },
  methods: {
    async addQuiz(e) {
      e.preventDefault();
      const response = await axios.post("api/Quiz/", {
        title: this.title,
        description: this.description
      });
      this.quizzes.push(response.data);
      this.title = "";
      this.description = "";
    },
    async removeTodo(item, i) {
      await axios.delete("api/Quiz/" + item._id);
      this.quizzes.splice(i, 1);
    },
  }
};
</script>

<!-- 
<template>
  <img alt="Vue logo" src="./assets/logo.png">
  <HelloWorld msg="Welcome to Your Vue.js App"/>
  {{ message }}
</template> -->

<style>
.main {
  margin: auto;
  margin-top: 3rem;
  max-width: 400px;
}

.form {
  display: flex;
  flex-direction: column;
  align-items: center;
}

 h3{
  font-size: 22px;
  font-weight: bold;
  text-align: center;
}

.input {
  width: 100%;
  padding: 10px;
}

.submit-button {
  width: 400px;
  padding: 10px;
  background-color: #1976d2;
  color: white;
  cursor: pointer;
}

.todo-container {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.todo-container ul {
  width: 100%;
  list-style: none;
  padding: 0;
}

.todo-container ul li {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 10px;
  border-bottom: 1px solid #e0e0e0;
}

.todo {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  padding: 10px;
  max-width: 250px;
}

.todo-name {
  font-size: 18px;
  font-weight: bold;
}

.todo-description {
  max-width: 70%;
  font-size: 14px;
}

.delete-btn {
  background-color: #f44336;
  color: white;
  padding: 10px;
  cursor: pointer;
  border: none;
}
</style>