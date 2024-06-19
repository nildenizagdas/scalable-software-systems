<template>
    <button class="Roundbutton">
      <slot></slot>
    </button>
</template>

<script>
export default {
    name: 'RoundButton'
}
</script>


<style scoped>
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
  background-color: #dcd800;
  border: none;
  border-radius: 20px; /* round edge */
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.Roundbutton:hover {
  background-color: #eee783;
}
</style>