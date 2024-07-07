<template>
  <div class="grid grid-cols-1 gap-3 place-items-center w-full mt-6">
    <TransitionGroup name="list">
    <div v-for="player in playerListLocal" :key="player.pos"
      class="relative bg-custom-color w-[90%] sm:w-3/4 md:w-1/2 p-2 rounded-md custom-shadow flex text-lg sm:text-xl md:text-2xl lg:text-3xl">
      <div class="w-2 sm:w-4 md:w-6 font-krabby">{{ player.pos }}.</div>
      <div class="ml-4 font-krabby">{{ player.name }}</div>
      <div class="absolute right-1 mr-5 font-bold text-blue-900"> {{ player.score }} </div>
    </div>
    </TransitionGroup>
    <button @click="add" class="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">Add Item</button>
  </div>
  
  </template>
    
  <script>
  
  export default {
    data () {
      return {
        playerListDatabase: [
          { name: 'rudow', pos: 1, score: 980, gained: 100 },
          { name: 'britz', pos: 2, score: 720, gained: 200 },
          { name: 'buckow', pos: 3, score: 680, gained: 250},
        ],
        playerListLocal: [],
        nextPos: 1, 
      };
    },
    methods: {
      add() {
        const newItem = {
        name: 'New Player',
        pos: this.nextPos,
        score: 0,
        };
        this.playerListLocal.push(newItem);
        this.nextPos++;
      },
      fillList(player) {
        const newItem = {
        name: player.name,
        pos: player.pos,
        score: player.score,
        };
        this.playerListLocal.push(newItem);
        this.nextPos++;
      }
    },
    mounted() {
      const delay = 500; // Delay in milliseconds

      const asyncAdd = async () => {
        for (let i = 0; i < this.playerListDatabase.length; i++) {
          await new Promise(resolve => setTimeout(resolve, delay));
          this.fillList(this.playerListDatabase[i]);
        }
      }
      asyncAdd(); // Start the async loop
    },
    unmounted() {
      this.playerListLocal = [];
    }
  }
  
  </script>
    
  <style scoped>
.list-move,
.list-enter-active,
.list-leave-active {
  transition: all 1s ease;
}
.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateY(30px);
}

  
  </style>
    