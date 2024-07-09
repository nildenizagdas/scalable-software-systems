<template>
  <div id="app">
    <div class="flex md:items-center gap-20 font-krabby">
    <router-link to="/generate-ai-quiz" class="w-1/2">
      <button class="Roundbutton">Generate AI Quiz</button>
    </router-link>
    <router-link to="/browse" class="w-1/2">
    <button class="Roundbutton">Browse for Quiz</button>
    <Register :rvisible="Popup_visible" @close="closePopupPlayquiz"></Register>
    </router-link>
    <router-link to="/create" class="w-1/2">
    <button class="Roundbutton"> Create Quiz
      <slot></slot>
    </button>
  </router-link>
    </div>
  <JoinQuiz></JoinQuiz>
  </div>
</template>

<script>
import JoinQuiz from '../components/JoinQuiz.vue';
import Register from '../components/PlayquizPopup.vue'

export default {
  name: "HomePage",
  components: {
    Register,
    JoinQuiz
  },
  data() {
    return {
      Popup_visible: false,
    };
  },
  methods: {
    showPopupPlayquiz() {
      this.Popup_visible = true;
    },
    closePopupPlayquiz() {
      this.Popup_visible = false;
    }
  },
};
</script>


<style scoped>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  color: #2c3e50;
  margin-top: -100px;
}

.button-container {
  display: flex;
  justify-content: center; /* Center horizontally */
  align-items: center; /* Center vertically */
  gap: 100px; /* Space between the buttons */
}

@font-face {
  font-family: 'Spongebob';
  src: url('@/assets/font/SpongeboyRegular-gx2n6.otf') format('opentype');
  font-weight: normal;
  font-style: normal;
}
.Roundbutton {
  @apply w-full h-20 text-2xl text-white font-bold bg-yellow-400 rounded-full cursor-pointer p-4 flex items-center justify-center;
  /*width: 256px;
  height: 80px;
  font-size: 25px;
  color: rgb(255, 255, 255);
  background-color: #e8da15;
  border: none;
  border-radius: 20px;
  cursor: pointer;
  transition: background-color 0.3s ease;*/
}

.Roundbutton:hover {
  background-color: #eee783;
}


</style>
