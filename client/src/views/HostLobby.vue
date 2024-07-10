<template>
  <div class="quiz-lobby">
    <h1 class="text-4xl text-center mb-4 font-krabby">
      Join the Game with your Phone!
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

    <button class="btn start-btn" @click="startHostingGame">Start Game</button>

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
</template>

<script>
import { userSocket } from "../socket";
import { thisSite } from "../api";

var QRCode = require("qrcode");

export default {
  name: "QuizLobby",
  props: {
    sessionId: String,
  },
  data() {
    return {
      pin: JSON.parse(localStorage.getItem("pin")),
      joinedPlayers: [],
      responseMessage: "",
      clientMessage: "",
      isNavigatingToHost: false,
    };
  },
  mounted() {
    userSocket.on("newPlayer", (data) => {
      this.joinedPlayers.push(data.nickname);
      console.log("New player joined:", data.nickname);
    });

    // Create QR Code
    var joinUrl = `http://${thisSite}:8080/join/${this.pin}`;
    var canvas = document.getElementById("qr_code");
    if (!canvas) {
      console.error("Canvas element not found");
      return;
    }
    QRCode.toCanvas(canvas, joinUrl, function (error) {
      if (error) console.error(error);
    });
  },
  computed: {
    messageFromServer() {
      return this.$route.query.message || "";
    },
  },
  methods: {
    startHostingGame() {
      userSocket.emit("sendQuestion", { sessionId: this.sessionId });
      userSocket.emit(
        "startGame",
        { sessionId: this.sessionId },
        (response) => {
          if (response.success) {
            console.log(response.message);
            this.isNavigatingToHost = true; // set to disable beforeRouteLeave when going to host
            this.$router.push({
              path: "/host/" + this.sessionId,
            });
          } else {
            console.error(response.message);
          }
        }
      );
    },
    beforeUnmount() {
      userSocket.off("newPlayer");
      userSocket.off("sendQuestion");
      userSocket.off("startGame");
    },
  },
  beforeRouteLeave(to, from, next) {
    if (this.isNavigatingToHost) {
      this.isNavigatingToHost = false;
      next();
    } else {
      const answer = window.confirm("Do you really want to exit the game?");
      if (answer) {
        next();
      } else {
        next(false);
      }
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
