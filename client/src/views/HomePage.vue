<template>
  <div id="app">
    <div class="button-container">
    <button class="Roundbutton" @click="showPopupPlayquiz"> Play Quiz</button>
    <Register :rvisible="Popup_visible" @close="closePopupPlayquiz"></Register>
    <router-link to="/create">
    <button class="Roundbutton"> Create Quiz
      <slot></slot>
    </button>
  </router-link>
    </div>
  </div>
</template>

<script>
import Register from '../components/PlayquizPopup.vue'

export default {
  name: "HomePage",
  components: {
    Register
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
  text-align: center;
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
  width: 256px; /* Fixed width */
  height: 80px; /* Fixed height */
  font-size: 25px;
  font-family: 'Spongebob', sans-serif;
  color: rgb(255, 255, 255);
  background-color: #e8da15;
  border: none;
  border-radius: 20px; /* round edge */
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.Roundbutton:hover {
  background-color: #eee783;
}

</style>
