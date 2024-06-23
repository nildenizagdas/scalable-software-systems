<!--<template>-->
<!--  <div>-->
<!--    <h1 class="quiz-title">Playing {{ quiz.title }}!</h1>-->

<!--    <button @click="connect">Connect</button>-->
<!--    <button @click="disconnect">Disconnect</button>-->

<!--    <form @submit.prevent="onSubmit">-->
<!--      <input :value="value" @input="$emit('update:value', $event.target.value)" />-->
<!--      <button type="submit" :disabled="isLoading">Submit</button>-->
<!--    </form>-->

<!--    <button @click="startGame">Start Game</button>-->
<!--  </div>-->
<!--</template>-->

<!--<script>-->
<!--import { socket } from '../socket';-->
<!--import { quizstore as Quiz } from '../globalStorage.js';-->

<!--export default {-->
<!--  name: 'PlayQuiz',-->
<!--  props: {-->
<!--    isLoading: {-->
<!--      type: Boolean,-->
<!--      default: false,-->
<!--    },-->
<!--    value: {-->
<!--      type: String,-->
<!--      default: '',-->
<!--    },-->
<!--    quiz_id: {-->
<!--      type: String,-->
<!--      required: true,-->
<!--    },-->
<!--    user: {-->
<!--      type: Object,-->
<!--      required: true,-->
<!--    }-->
<!--  },-->
<!--  data() {-->
<!--    return {-->
<!--      quiz: null,-->
<!--    };-->
<!--  },-->
<!--  async created() {-->
<!--    // Fetch the quiz data based on the quiz_id prop-->
<!--    this.quiz = await Quiz.getQuizById(this.quiz_id);-->
<!--  },-->
<!--  computed: {-->
<!--    userId() {-->
<!--      return this.user.id;-->
<!--    },-->
<!--    quizId() {-->
<!--      return this.quiz ? this.quiz.id : null;-->
<!--    }-->
<!--  },-->
<!--  methods: {-->
<!--    onSubmit() {-->
<!--      this.$emit('update:isLoading', true);-->

<!--      socket.timeout(5000).emit('create-something', this.value, () => {-->
<!--        this.$emit('update:isLoading', false);-->
<!--      });-->
<!--    },-->
<!--    connect() {-->
<!--      socket.connect();-->
<!--    },-->
<!--    disconnect() {-->
<!--      socket.disconnect();-->
<!--    },-->
<!--    startGame() {-->
<!--      socket.emit('startGame', {-->
<!--        user_id: this.userId,-->
<!--        quiz_id: this.quizId-->
<!--      });-->
<!--    }-->
<!--  }-->
<!--};-->
<!--</script>-->

<!--<style scoped>-->
<!--h3 {-->
<!--  text-align: left;-->
<!--}-->
<!--.answer-list h2,-->
<!--.quiz-title {-->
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
