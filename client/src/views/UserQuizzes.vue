<template>
  <div v-if="!user_name || user_name == user.name">
    <h2>Your created quizzes</h2>
  </div>
  <div v-else>
    <h2><u>{{ user_name }}</u>'s created quizzes</h2>
  </div>

  <!-- shown on /mine if not logged in -->
  <div v-if="!user_name && !user.name">
    <h3>You have to log in first!</h3>
  </div>

  <div v-if="quizzes.length == 0">
    <!-- shown on /mine if no quiz was created yet -->
    <div v-if="!user_name || user_name == user.name">
      <b>... None. <RouterLink to="/create">Create</RouterLink> a quiz first!</b>
    </div>
    <div v-else>
      <b>... None created yet</b>
    </div>
  </div>

  <QuizList :quizzes="quizzes"></QuizList>
</template>

<script>
import API from "../api";
import QuizList from '../components/QuizList.vue';
import {userStorage as user} from '../globalStorage.js'

export default {
  name: 'UserQuizzes',
  props: {
    user_name: String
  },
  components: {
    QuizList
  },
  data() { 
    return {
      quizzes: [],
      userToDisplay: this.user_name || user.name // user.name is currently logged in user
    }
  },
  setup() {
    return { user }
  },
  async mounted() {
    try {
      const response = await API.get(this.userToDisplay + "/quizzes");
      console.log(response)
      if (response && response.data) {
        this.quizzes = response.data;
      } else {
        console.error("Invalid response format", response);
      }
      
    } catch (error) {
      console.log(error.response)
      if (error.response) {
        if (error.response.data.message == "User not found") {
          console.log("User not found. Redirecting...")
          this.$router.push({name: '404NotFound'})
        }
      } else {
        console.error(error);
      }
    }
  }
}
</script>

<style scoped>

</style>
