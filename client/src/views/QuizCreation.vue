<template>
  <div class="main-body">
    <div v-if="!user.name" class="quiz-creation text-black">
      <p>You need to be logged in in order to create a quiz!</p>
    </div>

    <div v-else class="quiz-creation">
      <h1 class="text-4xl text-center mb-4 font-krabby">
        {{ edit_mode ? "Editing Quiz" : "Create a Quiz" }}
      </h1>

      <form @submit.prevent="submitQuiz" class="flex flex-col h-full">
        <div class="w-4/5 mx-auto">
          <div class="form-group">
            <input
              type="text"
              v-model="quizstore.quiz.title"
              placeholder="Add Title..."
              required
              class="w-full p-2 border rounded"
            />
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div class="form-group">
              <textarea
                v-model="quizstore.quiz.description"
                maxlength="500"
                placeholder="Add Description..."
                required
                class="w-full p-2 border rounded resize-y"
              ></textarea>
            </div>
            <div class="form-group">
              <label for="read_time" class="block">Read Time (s):</label>
              <input
                type="number"
                v-model="quizstore.read_time_global"
                @input="quizstore.updateReadTime()"
                required
                min="1"
                max="10000"
                class="w-full p-2 border rounded"
              />
              <label for="answer_time" class="block">Answer Time (s):</label>
              <input
                type="number"
                v-model="quizstore.answer_time_global"
                @input="quizstore.updateAnswerTime()"
                required
                min="1"
                max="10000"
                class="w-full p-2 border rounded"
              />
            </div>
          </div>
        </div>
        <div
          id="question-section"
          class="rounded-lg border border-gray-300 bg-white"
        >
          <draggable
            :list="quizstore.quiz.questions"
            class="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-2 gap-4 p-4"
          >
            <div
              v-for="(question, index) in quizstore.quiz.questions"
              :key="index"
            >
              <QuestionCreation :questionIndex="index" />
            </div>
          </draggable>

          <button
            class="ml-2 mb-2 bg-blue-200 text-gray-600 hover:bg-blue-400 font-bold py-2 px-4 rounded"
            @click.prevent="quizstore.addQuestion()"
          >
            Add Question
            <font-awesome-icon :icon="['fas', 'circle-plus']" class="text-xl" />
          </button>
        </div>

        <div class="flex justify-end items-center space-x-4 mt-4">
          <label for="published" class="text-lg font-bold flex items-center space-x-2 cursor-pointer select-none">
            <span>Publish Quiz:</span>
            <input
              type="checkbox"
              v-model="quizstore.published"
              id="published"
              class="w-6 h-6"
            />
          </label>
  
          <button
            class="text-lg w-48 bg-yellow-300 text-gray-600 hover:bg-yellow-400 font-bold py-2 px-4 rounded"
            type="submit"
          >
            {{ this.edit_mode ? "Save Changes" : "Submit Quiz" }}
          </button>
        </div>

        <!-- Error message box -->
        <div v-if="error_message" :key="error_message_key" class="error-msg">
          {{ error_message }}
        </div>
        <!-- Success message box -->
        <div v-if="success_message" class="success-msg">
          {{ success_message }}
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import API from "../api";
import QuestionCreation from "../components/QuestionCreation.vue";
import { quizstore } from "../globalStorage.js";
import { userStorage as user } from "../globalStorage.js";
import { VueDraggableNext } from "vue-draggable-next";

export default {
  data() {
    return {
      error_message: "",
      error_message_key: 0,
      success_message: "",
      edit_mode: false,
      dragOptions: {
        handle: ".drag-handle",
      },
    };
  },
  setup() {
    return { quizstore, user };
  },
  components: {
    QuestionCreation,
    draggable: VueDraggableNext,
  },
  props: {
    user_name: String,
    quiz_id: String,
  },
  mounted() {
    if (this.quiz_id && this.user_name) {
      this.edit_mode = true;
      this.loadQuiz();
    } else {
      quizstore.resetQuiz();
      quizstore.addQuestion();
    }
  },
  methods: {
    async submitQuiz() {
      if (this.edit_mode) {
        this.editQuiz();
      } else {
        this.addQuiz();
      }
    },
    async addQuiz() {
      //perform validation (Maybe cap the amount of questions to 100 or sum)
      const validationResult = quizstore.validateQuiz();
      if (validationResult.error == true) {
        this.error_message = validationResult.message;
        this.error_message_key++; //rerender error_message
        return;
      }

      //set creator of the quiz (no need to check if user.name is empty, since it is checked in validateQuiz())
      quizstore.quiz.creator_name = user.name;

      // Submit quiz if validation passed
      try {
        const res = await API.post(user.name + "/createQuiz", quizstore.quiz);

        console.log("Sending this quiz:", quizstore.quiz);
        console.log("Received this response:", res);
        this.success_message = "Quiz submitted successfully!";
        quizstore.resetQuiz();
        this.error_message = ""; //resetting error message
        // Redirect to the quizzes page
        this.$router.push({
          name: "SingleQuiz",
          params: { user_name: user.name, quiz_id: res.data._id },
        });
      } catch (error) {
        console.error("Error submitting quiz:", error);
        this.error_message = "Failed to submit quiz.";
        this.errorMessageKey++; // Increment key to trigger re-render
      }
    },
    async loadQuiz() {
      try {
        const response = await API.get(this.user_name + "/" + this.quiz_id);
        console.log(response);
        quizstore.quiz = response.data;
      } catch (error) {
        if (error.response.data.message == "Quiz not found") {
          console.log("Quiz not found. Redirecting...");
          this.$router.push({ name: "404NotFound" });
        }
      }
    },
    async editQuiz() {
      try {
        const res = await API.post(
          user.name + "/" + this.quiz_id + "/edit",
          quizstore.quiz
        );

        console.log("Sending this edited quiz:", quizstore.quiz);
        console.log("Received this response:", res);
        this.success_message = "Changes submitted successfully!";
        quizstore.resetQuiz();
        this.error_message = ""; //resetting error message
        // Redirect to the quiz page in 1s
        setTimeout(() => {
          this.$router.push(`/user/${user.name}/${this.quiz_id}`);
        }, 1000);
      } catch (error) {
        console.error("Error submitting changes:", error);
        this.error_message = "Failed to submit changes.";
        this.errorMessageKey++; // Increment key to trigger re-render
      }
    },
  },
};
</script>

<style scoped>
.quiz-creation {
  padding: 20px;
  margin: auto;
  width: 100%;
}

.form-group {
  margin-bottom: 20px;
}

input[type="text"],
textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
  box-sizing: border-box;
  font-size: 16px;
}

textarea {
  height: 250px;
  resize: none;
}

input[type="number"] {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
  box-sizing: border-box;
  font-size: 16px;
}
</style>
