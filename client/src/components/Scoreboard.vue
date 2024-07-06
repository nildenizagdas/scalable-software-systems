<template>
  <div class="grid grid-cols-1 gap-3 place-items-center w-full mt-6">  
    <div v-for="player in playerList" :key="player.pos"
      class="relative bg-custom-color w-[90%] sm:w-3/4 md:w-1/2 p-2 rounded-md custom-shadow flex text-lg sm:text-xl md:text-2xl lg:text-3xl">
      <div class="w-2 sm:w-4 md:w-6 font-krabby">{{ player.pos }}.</div>
      <div class="ml-4 font-krabby">{{ player.name }}</div>
      <div class="absolute right-1 mr-5 font-bold text-blue-900"> {{ player.score }} </div>
    </div>
  </div>
  </template>
    
  <script>
  
  export default {
    data () {
      return {
        playerList: [
          { name: 'rudow', pos: 1, score: 980, gained: 100 },
          { name: 'britz', pos: 2, score: 720, gained: 200 },
          { name: 'buckow', pos: 3, score: 680, gained: 250},
        ] 
      };
    }
  }
  
  </script>
    
  <style scoped>
  
  </style>
    