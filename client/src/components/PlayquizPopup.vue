<template>
    <div class="modal_overlay" v-if="rvisible">
      <!-- Transparent bubble background -->
      <div class="bubble_popup">
        <img src="@/assets/Bubble.png" alt="Bubble Image">

        <!-- Popup content -->
        <div class="popup_content">
        <button class="close-button" @click="close">X</button>

          <!-- Content of the popup box -->
          <div class="button_container">
            <button @click="bubble_button"> <img src="@/assets/Spongebobpencil.png" alt="Private" class="button_image"> Private </button>
            <button @click="bubble_button"> <img src="@/assets/Thaddaeus.png" alt="Browse" class="button_image"> Browse </button>
          </div>
        </div>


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

  @font-face {
  font-family: 'Spongebob';
  src: url('@/assets/font/SpongeboyRegular-gx2n6.otf') format('opentype');
  font-weight: normal;
  font-style: normal;
  }
  
  /* Popup background */
  .modal_overlay {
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
  
  .bubble_popup {
    position: relative;
    background: rgba(255, 255, 255, 0);
    padding: 20px;
    background: none;
    width: 600px;
    max-width: 90%;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  }
  .button_container {
    position: absolute;
    display: flex;
    justify-content: center;
    top: 50%;
    left: 47%;
    transform: translate(-50%, -50%);
    gap: 20px;
  }

  .button_container button {
    margin: 10px;
    padding: 10px 20px;
    font-size: 16px;
    cursor: pointer;
    background-color: #007bff00;
    color: white;
    border: none;
    border-radius: 4px;
  }

  .button_image {
  max-width: 160px; /* Set maximum width */
  max-height: 160px; /* Set maximum height */
  width: auto; /* Ensure aspect ratio is maintained */
  height: auto; /* Ensure aspect ratio is maintained */
  object-fit: contain; /* Ensure the image fits within the dimensions */
}
  .close-button {
    position: absolute;
    font-family: 'Spongebob', sans-serif;
    font-size: 35px;
    top: 10px;
    right: 10px;
    background: none;
    border: none;
    cursor: pointer;
  }
  
  .close-button:hover {
    color: rgba(255, 255, 0, 0.838);
  }
  
  .form {
    display: flex;
    border: none;
    flex-direction: column;
    align-items: center;
  }
  </style>