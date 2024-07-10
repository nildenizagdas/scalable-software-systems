<template>
  <div class="main-body">
    <h1 class="text-4xl text-center mb-4 font-krabby">
      <span v-if="!user_name || user_name == user.name">
        Your created quizzes
      </span>
      <span v-else>
        <u>{{ user_name }}</u>
        's created quizzes
      </span>
    </h1>

    <!-- shown on /mine if not logged in -->
    <div v-if="!user_name && !user.name">
      <h3>You have to log in first!</h3>
    </div>

    <div v-if="quizzes.length == 0">
      <!-- shown on /mine if no quiz was created yet -->
      <div v-if="!user_name || user_name == user.name">
        <b>
          ... None.
          <RouterLink to="/create">Create</RouterLink>
          a quiz first!
        </b>
      </div>
      <div v-else>
        <b>... None created yet</b>
      </div>
    </div>

    <QuizList :quizzes="quizzes"></QuizList>
  </div>
</template>

<script>
import { API } from "../api";
import QuizList from "../components/QuizList.vue";
import { userStorage as user } from "../globalStorage.js";

export default {
  name: "UserQuizzes",
  props: {
    user_name: String,
  },
  components: {
    QuizList,
  },
  data() {
    return {
      quizzes: [],
      userToDisplay: this.user_name || user.name, // user.name is currently logged in user
    };
  },
  setup() {
    return { user };
  },
  async mounted() {
    try {
      var quizzesEndpoint = this.userToDisplay + "/publicQuizzes";
      // If logged in user is viewing their own quizzes show all
      console.log(this.userToDisplay, user.name);
      if (this.userToDisplay == user.name) {
        quizzesEndpoint = this.userToDisplay + "/quizzes";
      }
      const response = await API.get(quizzesEndpoint);
      console.log(response);
      if (response && response.data) {
        this.quizzes = response.data;
      } else {
        console.error("Invalid response format", response);
      }
    } catch (error) {
      console.log(error.response);
      if (error.response) {
        if (error.response.data.message == "User not found") {
          console.log("User not found. Redirecting...");
          this.$router.push({ name: "404NotFound" });
        }
      } else {
        console.error(error);
      }
    }
  },
};
</script>

<style scoped></style>
