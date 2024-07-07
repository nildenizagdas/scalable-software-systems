<template>
  <div class="Quiz-container relative">
    <div class="Topbar text-center">
        <h1>(?/??)</h1>
    </div>
    <div class="Timer absolute top-30 -right-12 text-center font-krabby">
        <h2> 30 </h2>
    </div>
    <div class="Question">
        <h6> Quiz Question </h6>
    </div>
    <div class="Answer_button">
        <button class="button-1 relative">
            <img src="../assets/Patric.png" alt="Patric" class="absolute left-2 bottom-0 button-image h-16 w-16"> 1 </button>
        <button class="button-2 relative">
            <img src="../assets/Gary.png" alt="Gary" class="absolute left-1 bottom-0 button-image h-16 w-16 pl-2"> 2 </button>
        <button class="button-3 relative">
            <img src="../assets/Spongebob.png" alt="Spongebob" class="absolute left-1 bottom-0 button-image h-16 w-16 pl-2"> 3 </button>
        <button class="button-4 relative">
            <img src="../assets/Plankton.png" alt="Plankton" class="absolute left-1 bottom-1 button-image h-16 w-16 pl-2"> 4 </button>
    </div>
  </div>
</template>


<script>

</script>


<style>

.Quiz-container {
  display: flex;
  flex-direction: column;
}

.Topbar {
  width: 80px;
  background-color: rgba(97, 176, 97, 0.909);
  border-top-right-radius: 10px;
  border-top-left-radius: 10px;
  font-size: 20px;
}

.Timer {
  height: 100px;
  width: 100px;
  background-color: #c6bebe;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  margin-left: 20px;
  font-size: 30px;
  align-items: center;
  justify-content: center;
  box-shadow: 0 12px 16px 0 rgba(0, 0, 0, 0.272), 0 17px 50px 0 rgba(0,0,0,0.19);
}

.Question {
    align-items: center;
    width: 1000px;
    height: 200px;
    padding: 15px;
    background-color: white;
    border-bottom-left-radius: 10px;
    border-bottom-right-radius: 10px;
    text-align: justify;
    margin-bottom: 30px;
    box-shadow: 5px 8px #888888;
}

.Answer_button {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  justify-content: space-between;
  gap: 50px;
  width: 1000px;
  margin: 0 auto;
}

.Answer_button button {
  width: 100%; /* with this width and margin 0 auto in above will locate the buttons centered */
  height: 150px;
  border-radius: 10px;
  border: none;
  cursor: pointer;
  font-size: 16px;
  transition: background-color 0.3s;
  box-shadow: 0 12px 16px 0 rgba(0, 0, 0, 0.272), 0 17px 50px 0 rgba(0,0,0,0.19);
}

/* Different button colors */
.button-1 {
  background-color: rgb(234, 167, 167);
}

.button-2 {
  background-color: rgb(112, 176, 235);
}

.button-3 {
  background-color: rgb(240,227,63);
}

.button-4 {
  background-color: rgb(64,130,109);
}

.Answer_button button:hover {
    filter: brightness(0.9);
}

</style>