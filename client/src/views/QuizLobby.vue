<template>
  <!-- HOST -->
  <div v-if="isHost">
    <div class="quiz-lobby">
      <h1 class="text-4xl text-center mb-4 font-krabby">
        Welcome to the Quiz Lobby
      </h1>

      <div class="quiz-details">
        <div>
          <h1>
            PIN:
            <span class="pin">{{ pin }}</span>
          </h1>
        </div>
        <canvas id="qr_code">Loading QR code...</canvas>
      </div>

      <button class="btn start-btn" @click="startHostingGame">
        Start Game
      </button>

      <div class="joined-players">
        <h2>Players Joined:</h2>
        <ul v-if="joinedPlayers.length > 0" class="player-list">
          <li v-for="player in joinedPlayers" :key="player" class="player-item">
            {{ player }}
          </li>
        </ul>
        <p v-else>No players have joined yet</p>
      </div>

      <div v-if="responseMessage" class="response-message">
        <p>{{ responseMessage }}</p>
      </div>
    </div>
  </div>

  <!-- PLAYER -->
  <div v-else>
    <div class="main-body">
      <h1 class="text-4xl text-center mb-8 font-krabby">Quiz Time!</h1>

      <div class="quiz-session">
        <!-- Show waiting message if no questions have been received yet -->
        <p v-if="!message">Waiting for the host to start the game...</p>
        <!-- Display additional messages (like reading time) -->
        <p v-if="message">{{ clientMessage }}</p>
      </div>
    </div>
  </div>
</template>

<script>
import { userSocket } from "../socket";
import { userStorage as user } from "../globalStorage.js";
import { getCookie } from "../helpers";

var QRCode = require("qrcode");

export default {
  name: "QuizLobby",
  props: {
    session_id: String,
  },
  data() {
    return {
      isHost: user.host.isHost,
      /* quiz_id: this.$route.params.quiz_id, */
      /* session_id: user.host.session_id, */
      pin: user.host.pin,

      userId: getCookie("token"),

      joinedPlayers: [],
      responseMessage: "",
      clientMessage: "",
    };
  },
  mounted() {
    // Create QR Code
    var joinUrl = `http://localhost:8080/join/${this.pin}`;
    var canvas = document.getElementById("qr_code");
    userSocket.on("newPlayer", (data) => {
      this.joinedPlayers.push(data.nickname);
      console.log("New player joined:", data.nickname);
    });

    QRCode.toCanvas(canvas, joinUrl, function (error) {
      if (error) console.error(error);
    });

    // Optionally, you might want to emit an event to get the current players
    // userSocket.emit('getPlayers', { session_id: this.session_id }, (response) => {
    //   if (response.success) {
    //     this.joinedPlayers = response.players;
    //   } else {
    //     this.responseMessage = response.message;
    //   }
    // });
  },
  computed: {
    messageFromServer() {
      return this.$route.query.message || "";
    },
  },
  methods: {
    startHostingGame() {
      userSocket.emit("sendQuestion", { sessionId: this.session_id });
      userSocket.emit(
        "startGame",
        { session_id: this.session_id },
        (response) => {
          if (response.success) {
            console.log(response.message);
            this.$router.push({
              path: "/host/" + this.session_id,
              query: { userId: this.userId },
            });
          } else {
            console.error(response.message);
          }
        }
      );
    },
    /* async loadQuiz() {
      try {
        const response = await API.get(`${this.userToDisplay}/${this.quiz_id}`);
        this.quiz = response.data;
      } catch (error) {
        console.error("Failed to fetch quiz:", error);
        if (
          error.response &&
          error.response.data.message === "Quiz not found"
        ) {
          console.log("Quiz not found. Redirecting...");
          this.$router.push({ name: "404NotFound" });
        }
      }
    }, */
  },
  beforeRouteLeave(to, from, next) {
    const answer = window.confirm("Do you really want to exit the game?");
    if (answer) {
      next();
    } else {
      next(false);
    }
  },
};
</script>

<style scoped>
.quiz-lobby {
  max-width: 900px;
  margin: 50px auto;
  padding: 30px;
  background-color: #f0f0f0;
  border: 2px solid #ccc;
  border-radius: 12px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  text-align: center;
}

.quiz-title {
  font-size: 28px;
  margin-bottom: 30px;
}

.quiz-details,
.joined-players {
  margin-bottom: 30px;
}

.quiz-details h2,
.joined-players h2 {
  font-size: 22px;
  margin-bottom: 15px;
}

.pin {
  font-size: 24px;
  font-weight: bold;
  color: #007bff;
}

.player-list {
  list-style-type: none;
  padding: 0;
}

.player-item {
  margin-bottom: 10px;
  font-size: 18px;
}

.joined-players p {
  font-style: italic;
  color: #888;
}

.response-message {
  font-size: 18px;
  color: #ff0000;
}

#qr_code {
  margin: 0 auto;
  display: block;
  min-width: 200px;
  min-height: 200px;
  border: 1px solid #ccc;
  border-radius: 8px;
  margin-bottom: 20px;
  margin-top: 20px;
}

.btn {
  padding: 10px 20px;
  font-size: 16px;
  cursor: pointer;
  border: none;
  border-radius: 4px;
  background-color: #3498db;
  color: white;
  transition: background-color 0.3s ease;
}

.btn:hover {
  background-color: #2980b9;
}

.start-btn {
  display: block;
  margin: 0 auto;
  margin-bottom: 20px;
  padding: 12px 24px;
  font-size: 18px;
  background-color: #e67e22;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.start-btn:hover {
  background-color: #d35400;
}
</style>
