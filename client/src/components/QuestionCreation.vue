<template>
    <div v-if="isEditing" class="relative question-group">
      <!-- Question creation form -->
      <div class="form-group">
        <input type="text" placeholder="Add Question..." v-model="quizstore.quiz.Questionlist[questionIndex].question" required>
      </div>
      <!-- Answer creation form -->
      <div v-for="(answer, index) in quizstore.quiz.Questionlist[questionIndex].answers" :key="index" class="answers-group flex items-center space-x-2">
        <input type="text" v-model="answer.text" placeholder="Answer option..." required>

        <!-- ToggleSwitch to pick correct answer -->
        <ToggleSwitch :isChecked="answer.isCorrect" @handleCheckboxChange="answer.isCorrect = !answer.isCorrect" class="flex-none"/>

        <!-- Remove answer icon -->
        <font-awesome-icon :icon="['far', 'trash-can']"
          :class="canDeleteAnswer(questionIndex) ? 'enabled-del-icon' : 'disabled-del-icon'" class="flex-none"
          @click="quizstore.removeAnswer(questionIndex, index)"
        />
      </div>
      <!-- Add answer button -->
      <button @click="quizstore.addAnswer(questionIndex)" 
        :disabled="!canAddAnswer(questionIndex)"  type="button"
        :class="canAddAnswer(questionIndex) ? 'bg-blue-200 text-gray-600 hover:bg-blue-400' : 'disabled-btn'"
        class="mr-2 mb-2 font-bold py-2 px-4 rounded">
        Add Answer 
        <font-awesome-icon :icon="['fas', 'circle-plus']" class="text-xl"/>
      </button>
      <!-- Hide button -->
      <button @click="hide" type="button"
        :disabled="!canHideQuestion(questionIndex)" 
        :class="canHideQuestion(questionIndex) ? 'bg-blue-200 text-gray-600 hover:bg-blue-400' : 'disabled-btn'"
        class="mb-2 font-bold py-2 px-4 rounded"
        >hide</button>

      <!-- Display index -->
    <span class="absolute bottom-1 right-2 text-gray-500">
    {{ questionIndex + 1 }}
    </span>
    <!-- Display question menu -->
    <span class="absolute top-1 right-1 w-6 h-8 text-center text-gray-500 text-2xl hover:text-gray-700" @click="toggleDropdown">
      <font-awesome-icon :icon="['fas', 'ellipsis-vertical']"/>
      <!-- Dropdown menu -->
    <div v-if="showDropdown" id="dropdownDots" class="z-10 bg-gray-100 shadow w-32 relative">
      <ul class="py-2 text-sm text-gray-700">
        <li>
          <a href="#" @click.prevent="handleLinkClick" class="block px-4 py-2 hover:bg-gray-300">placeholder</a>
        </li>
        <li>
          <a href="#" @click.prevent="handleLinkClick" class="block px-4 py-2 hover:bg-gray-300">placeholder</a>
        </li>
        <li>
          <a href="#" @click.prevent="handleLinkClick; quizstore.removeQuestion(questionIndex)" class="block px-4 py-2 text-white"
          :disabled="quizstore.quiz.Questionlist.length <= 1"
          :class="{ 'disabled-btn': quizstore.quiz.Questionlist.length <= 1, 'delete-btn': quizstore.quiz.Questionlist.length > 1 }"
          >Delete</a>
        </li>
      </ul>
    </div>
    </span>
    </div>
    <div v-else class="relative question-group question-display">
      <p>{{ quizstore.quiz.Questionlist[questionIndex].question }}</p>
      <button @click="edit"  type="button" class=" absolute bottom-1 right-1 mr-6 font-bold px-3 py-1 rounded bg-blue-200 text-gray-600 hover:bg-blue-400">Edit</button>
      <span class="absolute bottom-1 right-2 text-gray-500">
        {{ questionIndex + 1 }}
      </span>
    </div>

</template>
 
<script>
import {quizstore} from '../globalStorage.js'
import ToggleSwitch from './ToggleSwitch.vue';

export default {
  props: {
    questionIndex: Number,
  },
  components: {
    ToggleSwitch
  },
  data() {
    return {
      question: '',
      isEditing: true, // State to control editing mode
      showDropdown: false
    };
  },
  setup() {
    return { quizstore };
  },
  methods: {
    hide() {
      this.isEditing = false;
    },
    edit() {
      this.isEditing = true;
    },
    toggleDropdown() {
      this.showDropdown = !this.showDropdown;
    },
    canDeleteAnswer(questionIndex){
      if (quizstore.quiz.Questionlist[questionIndex].answers.length > 2) {
        return true;
      }
      return false;
    },
    canAddAnswer(questionIndex){
      if (quizstore.quiz.Questionlist[questionIndex].answers.length < 4) {
        return true;
      }
      return false;
    },
    canHideQuestion(questionIndex) {
      if (quizstore.quiz.Questionlist[questionIndex].question.trim().length == 0) {
        return false;
      }
      return true;
    }
  },
};
</script>

<style scoped>

input[type="text"],
textarea {
  width: 90%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
  box-sizing: border-box;
  font-size: 14px;
}

.question-group {
  border: 1px solid #ccc;
  padding: 10px;
  margin: 10px;
  margin-bottom: 5px;
  border-radius: 5px;
  background-color: #FAF9F6;
}

.form-group {
  margin-bottom: 10px;
}

.answers-group {
  margin-bottom: 10px;
}

.question-display {
  display: flex;
  align-items: center;
}

.question-display p {
  @apply break-words overflow-ellipsis max-w-full
}

.enabled-del-icon {
  @apply cursor-pointer text-lg text-red-500 hover:text-red-700;
}

.disabled-del-icon {
  @apply cursor-not-allowed text-lg text-gray-500;
}

</style>
