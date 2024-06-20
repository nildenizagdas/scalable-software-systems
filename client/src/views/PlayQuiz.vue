<!--<template>-->
<!--  <h1 class="quiz-title"> Playing {{ quiz.title }} !</h1>-->

<!--  <button @click="connect()">Connect</button>-->
<!--  <button @click="disconnect()">Disconnect</button>-->

<!--  <form @submit.prevent="onSubmit">-->
<!--    <input v-model="value" />-->
<!--    <button type="submit" :disabled="isLoading">Submit</button>-->
<!--  </form>-->

<!--</template>-->

<!--<script>-->
<!--// import API from "../api";-->
<!--import {userStorage as user} from '../globalStorage.js'-->
<!--import { state } from "@/socket"-->

<!--export default {-->
<!--  name: 'PlayQuiz',-->
<!--  props: {-->
<!--    isLoading: false,-->
<!--    value: "",-->
<!--  },-->
<!--  data() { -->
<!--    return {-->
<!--    }-->
<!--  },-->
<!--  setup() {-->
<!--    return { user }-->
<!--  },-->
<!--  async mounted() {-->
<!--  },-->
<!--  computed: {-->
<!--    connected() {-->
<!--      return state.connected;-->
<!--    }-->
<!--  },-->
<!--  methods: {-->
<!--    onSubmit() {-->
<!--      this.isLoading = true;-->

<!--      socket.timeout(5000).emit("create-something", this.value, () => {-->
<!--        this.isLoading = false;-->
<!--      });-->
<!--    },-->
<!--    connect() {-->
<!--      socket.connect();-->
<!--    },-->
<!--    disconnect() {-->
<!--      socket.disconnect();-->
<!--    }-->
<!--  }-->
<!--}-->
<!--</script>-->


<!--<style scoped>-->
<!--h3 {-->
<!--  text-align: left;-->
<!--}-->
<!--.answer-list h2, .quiz-title {-->
<!--  text-align: center;-->
<!--}-->

<!--.answer-list ul {-->
<!--  list-style-type: none;-->
<!--  padding: 0;-->
<!--}-->

<!--.answer-list li {-->
<!--  padding: 10px;-->
<!--  border-bottom: 1px solid #ddd;-->
<!--}-->

<!--.answer-list li:last-child {-->
<!--  border-bottom: none;-->
<!--}-->

<!--.answer-correct {-->
<!--  color: green;-->
<!--}-->
<!--</style>-->
