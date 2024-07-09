<template>
  <div class="main-body">
    <h1 class="text-4xl text-center mb-8 font-krabby">
      Test Quiz {{ quiz.title }}
    </h1>

    <!-- Owner and Description sections remain unchanged -->

    <!-- Sessions Section -->
    <div class="mb-6 p-4 pb-2 border border-gray-300 rounded-lg bg-gray-100">
      <h2 class="text-2xl font-bold">Sessions:</h2>
      <div class="session-list">
        <ul>
          <li v-for="(session, index) in sessions" :key="index" class="mb-4">
            <div class="date-container rounded-lg bg-blue-200 border-none">
              <button
                class="date-btn rounded-lg bg-blue-400 border-none p-2 w-full text-left cursor-pointer hover:bg-blue-300"
                @click="toggleLeaderboard(index)"
              >
                <b>{{ session.date }}</b>
              </button>
              <ul v-if="session.showLeaderboard" class="leaderboard-list mt-2">
                <li v-for="(player, playerIndex) in session.leaderboard.playerListDatabase" :key="playerIndex" class="flex items-center mb-2">
                  <div class="w-full flex justify-between">
                    <span>{{ player.pos }} {{ player.name }}</span>
                    <span>{{ player.score }}</span>
                  </div>
                </li>
              </ul>
            </div>
          </li>
        </ul>
      </div>
    </div>

    <!-- Buttons section for quiz management (play, edit, delete) remains unchanged -->

    <!-- Response and Error Messages section remains unchanged -->

  </div>
</template>

<script>
import API from "../api";
import { userStorage as user } from "../globalStorage.js";

export default {
  name: "SingleQuiz",
  props: {
    user_name: String,
    quiz_id: String,
  },
  data() {
    return {
      quiz: {},
      isOwner: this.user_name == user.name,
      userToDisplay: this.user_name || user.name,
      errorMessage: "",
      responseMessage: "",
      sessions: [
        {
          date: '2023-07-01', // Dummy date, replace with actual data
          showLeaderboard: false,
          leaderboard: {
            playerListDatabase: [
              { name: 'rudow', pos: 1, score: 980, gained: 100 },
              { name: 'britz', pos: 2, score: 720, gained: 200 },
              { name: 'buckow', pos: 3, score: 680, gained: 250 },
            ],
          },
        },
        {
          date: '2023-07-02', // Dummy date, replace with actual data
          showLeaderboard: false,
          leaderboard: {
            playerListDatabase: [
              { name: 'player1', pos: 1, score: 860, gained: 150 },
              { name: 'player2', pos: 2, score: 790, gained: 120 },
              { name: 'player3', pos: 3, score: 620, gained: 90 },
            ],
          },
        },
        // Add more sessions as needed
      ],
    };
  },
  setup() {
    return { user };
  },
  async mounted() {
    try {
      const response = await API.get(this.userToDisplay + "/" + this.quiz_id);
      this.quiz = response.data;
    } catch (error) {
      if (error.response.data.message == "Quiz not found") {
        this.$router.push({ name: "404NotFound" });
      }
    }
  },
  methods: {
    toggleLeaderboard(index) {
      this.sessions[index].showLeaderboard = !this.sessions[index].showLeaderboard;
    },
  },
};
</script>

<style scoped>
.main-body {
  font-family: Arial, sans-serif;
}

.session-list .date-container {
  background-color: #d8e9ff; /* Blue background for session dates */
  padding: 0.4rem; /* Add padding */
}

.date-btn {
  background-color: #BFDBFE;
}

.date-btn:hover {
  background-color: #b3ceee;
}

.leaderboard-list {
  margin-top: 0.5rem;
  background-color: #d8e9ff;
  padding: 0.5rem;
}


.leaderboard-list li:not(:last-child) {
  border-bottom: 1px solid #b5d2ff;
}
</style>
