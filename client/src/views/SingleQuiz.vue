<template>
  <div class="main-body">
    <h1 class="text-4xl text-center mb-8 font-krabby">
      <p>
        {{ quiz.title }}
      </p>
    </h1>
    <h2 v-if="!quiz.published" class="text-2xl font-bold text-red-500">
      This quiz is not published yet.
    </h2>

    <h2 class="text-2xl font-bold">
      By:&nbsp;
      <RouterLink
        :to="'/user/' + user_name"
        class="underline text-blue-800 hover:text-blue-600 font-krabby">
        {{ isOwner ? "Yourself" : user_name }}
      </RouterLink>
    </h2>
    <br />

    <div class="text-l font-bold">Description:</div>
    <div class="mb-6 p-4 border border-gray-300 rounded-lg bg-gray-100 text-lg">
      {{ quiz.description }}
    </div>

    <h2 class="text-2xl font-bold">Questions:</h2>
    <div class="mb-6 p-4 pb-2 border border-gray-300 rounded-lg bg-gray-100">
      <div class="question-list">
        <ul>
          <li v-for="question in quiz.questions" :key="question._id">
            <div class="question mb-1 p-1.5 rounded-lg bg-blue-400">
              <button
                class="question-btn rounded-lg bg-blue-200 border-none p-2 w-full text-left cursor-pointer hover:bg-blue-100"
                @click="toggleAnswers(question)">
                <b>{{ question.question }}</b>
              </button>
              <ul v-if="question.showAnswers" class="answer-list mt-2">
                <li
                  v-for="answer in question.answers"
                  :key="answer._id"
                  class="flex items-center">
                  <div
                    class="mb-1 w-6 h-6 flex items-center justify-center rounded-full mr-2"
                    :class="{
                      'bg-green-500': answer.isCorrect,
                      'bg-red-500': !answer.isCorrect,
                    }">
                    <!-- Custom SVG icon for checkmark -->
                    <font-awesome-icon
                      v-if="answer.isCorrect"
                      :icon="['fas', 'check']"
                      class="w-4 h-4 text-white" />
                    <!-- Custom SVG icon for cross -->
                    <font-awesome-icon
                      v-else
                      :icon="['fas', 'xmark']"
                      class="w-4 h-4 text-white" />
                  </div>
                  <span>{{ answer.text }}</span>
                </li>
              </ul>
            </div>
          </li>
        </ul>
      </div>
    </div>

    <button
      class="mt-4 text-lg bg-yellow-300 text-gray-600 hover:bg-yellow-400 font-bold py-2 px-8 rounded"
      @click="hostQuiz()">
      Host Live
    </button>
    &nbsp;

    <button
      class="mt-4 text-lg bg-yellow-300 text-gray-600 hover:bg-yellow-400 font-bold py-2 px-8 rounded"
      @click="showResults()">
      Your Results
    </button>
    &nbsp;

    <span v-if="isOwner">
      <button
        v-if="!quiz.played"
        class="mt-4 text-lg bg-yellow-300 text-gray-600 hover:bg-yellow-400 font-bold py-2 px-8 rounded"
        @click="editQuiz()">
        Edit Quiz
      </button>
      <button
        v-else
        class="mt-4 text-lg bg-gray-300 text-gray-600 font-bold py-2 px-8 rounded cursor-default"
        title="Quiz has been played and cannot be edited">
        Edit Quiz
      </button>
      &nbsp;

      <button
        class="mt-4 text-lg bg-red-400 text-gray-600 hover:bg-red-500 font-bold py-2 px-2 rounded"
        @click="deleteQuiz()">
        Delete Quiz
      </button>
    </span>

    <div v-if="responseMessage" class="response-message text-green-500 mt-2">
      {{ responseMessage }}
    </div>
    <div v-if="errorMessage" class="error-message text-red-500 mt-2">
      {{ errorMessage }}
    </div>
  </div>
</template>

<script>
import { API } from "../api";
import { userSocket } from "../socket";
import { userStorage as user } from "../globalStorage.js";

export default {
  name: "SingleQuiz",
  props: {
    user_name: String,
    quizId: String,
  },
  data() {
    return {
      quiz: {},
      isOwner: this.user_name == user.name,
      userToDisplay: this.user_name || user.name, // user.name is currently logged in user
      errorMessage: "",
      responseMessage: "",
      userHasPlayedQuiz: false,
    };
  },
  setup() {
    return { user };
  },
  async mounted() {
    try {
      const response = await API.get(this.userToDisplay + "/" + this.quizId);
      console.log(response);
      this.quiz = response.data;
    } catch (error) {
      if (error.response.data.message == "Quiz not found") {
        console.log("Quiz not found. Redirecting...");
        this.$router.push({ name: "404NotFound" });
      }
    }
  },
  methods: {
    toggleAnswers(question) {
      question.showAnswers = !question.showAnswers;
    },
    alert(msg) {
      alert(msg);
    },
    editQuiz() {
      this.$router.push(
        "/user/" + this.userToDisplay + "/" + this.quizId + "/edit"
      );
    },
    hostQuiz() {
      userSocket.emit(
        "startSession",
        {
          quizId: this.quizId,
          socketId: userSocket.id,
        },
        (response) => {
          if (response.success) {
            console.log("Received response from server:", response);

            localStorage.setItem("pin", response.pin);
            localStorage.setItem(
              "HostedQuizQuestionAmount",
              JSON.stringify(this.quiz.questions.length)
            );

            this.$router.push({
              path: "/lobby/" + response.sessionId + "/host",
            });
          } else {
            this.errorMessage = response.message;
            console.error("Error from server:", response);
          }
        }
      );
      userSocket.on("error", (error) => {
        console.error("Error from server:", error);
        this.errorMessage = error.message;
      });
    },
    async deleteQuiz() {
      const answer = window.confirm("Do you really want to delete the quiz?");

      // Only if prompted 'yes' and logged in as the user who created the quiz
      if (answer && this.userToDisplay == user.name) {
        try {
          const res = await API.delete(user.name + "/" + this.quizId);
          console.log("Response received:", res.data);

          if (res.status == 200) {
            console.log("Quiz deleted:\n", res.data);
            this.$router.push({
              name: "UserQuizzes",
              params: { user_name: user.name },
            });
          }
        } catch (error) {
          console.error(
            "Error deleting quiz:\n",
            error.response ? error.response.data : error.message
          );
        }
      }
    },
    showResults() {
      console.log("alodoa: " + this.quizId);
      this.$router.push("/user/" + this.quizId + "/results");
    },
  },
  beforeUnmount() {
    userSocket.off("startSession");
    userSocket.off("error");
  },
};
</script>

<style scoped>
/* Additional styles for quiz boxes */
.question-list .question {
  background-color: #d8e9ff; /* Darker blue background for quiz boxes */
}

.question-list .question-btn:hover {
  background-color: #b3ceee; /* Even darker blue hover effect */
}

/* Additional styles for custom SVG icons */
.answer-list .w-6 {
  width: 1.5rem; /* Adjust the size of the circle */
  height: 1.5rem; /* Adjust the size of the circle */
}

.answer-list svg {
  display: block;
  margin: auto;
}

.answer-list .bg-green-500 {
  background-color: #16a34a; /* Green background color for correct answer */
}

.answer-list .bg-red-500 {
  background-color: #ef4444; /* Red background color for incorrect answer */
}

.answer-list svg.text-white {
  /* Color of the checkmark and cross icons */
  color: #ffffff;
}

/* Additional styles for sectioning and text size */
.main-body {
  font-family: Arial, sans-serif;
}

h2 {
  margin-bottom: 0.5rem;
}

p {
  margin-bottom: 1.5rem;
}
</style>
