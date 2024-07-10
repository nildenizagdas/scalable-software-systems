<template>
  <div class="main-body">
    <h1 class="text-4xl text-center mb-8 font-krabby">Sessions</h1>
    <div class="mb-6 p-4 pb-2 border border-gray-300 rounded-lg bg-gray-100">
      <!-- Owner and Description sections remain unchanged -->

      <!-- Sessions Section -->

      <div class="session-list">
        <ul>
          <li v-for="(session, index) in sessions" :key="index" class="mb-4">
            <div class="date-container rounded-lg bg-blue-200 border-none">
              <button
                class="date-btn rounded-lg bg-blue-400 border-none p-2 w-full text-left cursor-pointer hover:bg-blue-300"
                @click="toggleLeaderboard(index)">
                <b>{{ session.been_played }}</b>
              </button>
              <ul
                v-if="this.sessionsShowBools[index]"
                class="leaderboard-list mt-2">
                <li
                  v-for="(player, playerIndex) in this.leaderboardList[index]
                    .ranks"
                  :key="playerIndex"
                  class="flex items-center mb-2">
                  <div class="w-full flex justify-between">
                    <span class="font-krabby">
                      {{ playerIndex + 1 }}. {{ player.nickname }}
                    </span>
                    <span>{{ player.score }}</span>
                  </div>
                </li>
                <a
                  @click="
                    navigateToDetailedResults(session.host, session.sessionId)
                  "
                  class="flex justify-end hover:underline text-blue-800 hover:text-blue-600 font-krabby">
                  <p>
                    See detailed Results
                    <font-awesome-icon :icon="['fas', 'arrow-right']" />
                  </p>
                </a>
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
import { API } from "../api";

export default {
  name: "UserQuizResults",
  props: {
    quizId: String,
  },
  data() {
    return {
      sessions: [],
      sessionsShowBools: [], // List to save which session's leaderboard should show
      leaderboardList: [], // List that saves the leaderboards of sessions, only when session is selected will the leaderboard be loaded in
    };
  },
  async mounted() {
    try {
      const response = await API.get(
        "/quizzes/getSessionFromQuiz/" + this.quizId
      );
      console.log(response);
      this.sessions = response.data;
      // reformat been_played attribute to readable datetime
      for (let i = 0; i < this.sessions.length; i++) {
        const date = new Date(this.sessions[i].been_played);
        const formattedDateTime = `${date.toLocaleDateString()} ${date.toLocaleTimeString()}`;
        this.sessions[i].been_played = formattedDateTime;
      }
      this.sessionsShowBools = new Array(this.sessions.length).fill(false);
      // Create leaderboardList with the same length as sessions, initialized with unique empty objects
      this.leaderboardList = Array.from(
        { length: this.sessions.length },
        () => ({})
      );
    } catch (error) {
      console.log("Could not get Results for current User");
      this.$router.push({ name: "404NotFound" });
    }
  },
  methods: {
    async toggleLeaderboard(index) {
      if (!this.sessionsShowBools[index]) {
        // check if leaderboard has already been loaded in
        if (Object.keys(this.leaderboardList[index]).length > 0) {
          this.sessionsShowBools[index] = true;
          return;
        }
        // implement loading maybe
        try {
          console.log("seshid: " + this.sessions[index].sessionId);
          const response = await API.get(
            "/quizzes/getLeaderboard/" + this.sessions[index].sessionId
          );
          console.log(response);
          this.leaderboardList[index] = response.data;
        } catch (error) {
          console.log(
            "Could not get the Leaderboard for Session: " +
              this.sessions[index].sessionId
          );
        }
        console.log("nicky: " + this.leaderboardList[index].been_played);
        // finish loading here
        this.sessionsShowBools[index] = true;
      } else {
        this.sessionsShowBools[index] = false;
      }
    },
    navigateToDetailedResults(userId, sessionId) {
      this.$router.push(
        "/user/" + userId + "/" + this.quizId + "/" + sessionId + "/results"
      );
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
  background-color: #bfdbfe;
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
