<template>
    <div class="modal-overlay" v-if="rvisible">
      <!-- Transparent bubble background -->

        <!-- Popup content -->
        <div class="modal">
          <button class="close-button text-red-500" @click="close">X</button>

          <!-- Content of the popup box -->
          <router-link to="/join">
          <button class="font-krabby text-xl mt-4 text-lg w-48 bg-yellow-300 text-gray-600 hover:bg-yellow-400 font-bold py-2 px-4 rounded self-end" @click="bubble_button"> Join Quiz </button>
          </router-link>
          <router-link to="/browse">
          <button class="font-krabby text-xl mt-4 text-lg w-48 bg-yellow-300 text-gray-600 hover:bg-yellow-400 font-bold py-2 px-4 rounded self-end" @click="bubble_button"> Browse for Quiz </button>
          </router-link>
        </div>
    </div>  
  </template>
  
  <script>
  
  export default {
    name: 'PopupBox',
    props: {
      rvisible: {
        type: Boolean,
        default: false
      }
    },
    methods: {
      close() {
        this.$emit('close');
      },  
    }   
  };
  </script>
  
  <style scoped>
  
  /* Popup background */
  .modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.639);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000; /* Ensure it's above other content */
  }

.modal {
  position: relative;
  background: #fff6e9;
  padding: 20px;
  border-radius: 20px;
  width: 400px;
  max-width: 90%;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

  .close-button {
  position: absolute;
  top: 10px;
  right: 10px;
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
}
  
  .close-button:hover {
    color: rgba(255, 255, 0, 0.838);
  }

  </style>