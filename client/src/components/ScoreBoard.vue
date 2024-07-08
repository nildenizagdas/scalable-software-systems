<template>
  <div class="grid grid-cols-1 gap-3 place-items-center w-full mt-6">
    <TransitionGroup name="list">
    <div v-for="player in leaderboardLocal" :key="player.pos"
      class="relative bg-custom-color w-[90%] sm:w-3/4 md:w-1/2 p-2 rounded-md custom-shadow flex text-lg sm:text-xl md:text-2xl lg:text-3xl">
      <div class="w-2 sm:w-4 md:w-6 font-krabby">{{ player.pos }}.</div>
      <div class="ml-4 font-krabby">{{ player.name }}</div>
      <div class="absolute right-1 mr-5 font-bold text-blue-900"> {{ player.score }} </div>
    </div>
    </TransitionGroup>
  </div>
  
  </template>
    
  <script>
  
  export default {
    props: [ 'leaderboard' ],
    data () {
      return {
        playerListDatabase: [
          { name: 'rudow', pos: 1, score: 980, gained: 100 },
          { name: 'britz', pos: 2, score: 720, gained: 200 },
          { name: 'buckow', pos: 3, score: 680, gained: 250},
        ],
        leaderboardLocal: [],
        nextPos: 1, 
      };
    },
    methods: {
      fillList(player) {
        const newItem = {
        name: player.nickname,
        pos: this.nextPos,
        score: player.score,
        };
        this.leaderboardLocal.push(newItem);
        this.nextPos++;
      }
    },
    mounted() {
      const delay = 500; // Delay in milliseconds

      const asyncAdd = async () => {
        for (let i = 0; i < this.leaderboard.length; i++) {
          await new Promise(resolve => setTimeout(resolve, delay));
          this.fillList(this.leaderboard[i]);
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
    