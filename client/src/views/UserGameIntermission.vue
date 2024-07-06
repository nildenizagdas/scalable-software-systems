<template>
    <div class="grid grid-col-1 w-full place-items-center">
        <UserScore/>
        <ScoreBoard/>
    </div>
    
</template>
  
  
<script>
import UserScore from "../components/UserScore.vue";
import ScoreBoard from "../components/ScoreBoard.vue";

export default {
  data() {
    return {
    };
  },
  components: {
    UserScore,
    ScoreBoard,
  },
  methods: {
    
  },
};

</script>
  
<style scoped>
</style>
  