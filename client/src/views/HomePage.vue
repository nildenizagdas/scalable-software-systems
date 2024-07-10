<template>
  <div id="app" class="pt-0 md:pt-40">
    <div class="flex gap-20 font-krabby">
      
      <router-link to="/browse" class="w-1/2">
      <button class="Roundbutton">Browse for Quiz</button>
      </router-link>
      <router-link to="/create" class="w-1/2">
      <button class="Roundbutton"> Create Quiz</button>
      </router-link>
    </div>
    <JoinQuiz></JoinQuiz>
    <div class="main-body w-full text-xl text-center" >
      <p class="p-2">Try generating a quiz about any topic you can think of!</p>
      <router-link to="/generate-ai-quiz" class=" font-krabby">
        <button class="Roundbutton">Generate AI Quiz</button>
      </router-link>
    </div>
  </div>
</template>

<script>
import JoinQuiz from '../components/JoinQuiz.vue';

export default {
  name: "HomePage",
  components: {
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
  @apply w-full h-20 text-xl sm:text-2xl text-gray-600 font-bold bg-yellow-400 hover:bg-yellow-300 rounded-md cursor-pointer p-4 flex items-center justify-center;
}


</style>
