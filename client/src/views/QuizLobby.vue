<template>
  <div class="quiz-lobby">
    <h1 class="quiz-title">Welcome to the Quiz Lobby</h1>

    <div class="quiz-details">
      <div>
        <h2>PIN:</h2>
        <p class="pin">{{ pin }}</p>
      </div>
      <canvas id="qr_code">Loading QR code...</canvas>
    </div>

    <div class="joined-players">
      <h2>Players Joined:</h2>
      <ul v-if="joinedPlayers.length > 0" class="player-list">
        <li
          v-for="player in joinedPlayers"
          :key="player.id"
          class="player-item"
        >
          {{ player.name }}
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
var QRCode = require("qrcode");

export default {
  name: "QuizLobby",
  data() {
    return {
      quiz_id: this.$route.params.quiz_id,
      pin: this.$route.query.pin,
      session_id: this.$route.query.session_id,
      joinedPlayers: [],
      responseMessage: "",
    };
  },
  mounted() {
    // Create QR Code
    var joinUrl = `http://localhost:8080/join/${this.pin}`;
    var canvas = document.getElementById("qr_code");

    QRCode.toCanvas(canvas, joinUrl, function (error) {
      if (error) console.error(error);
    });

    userSocket.on("newPlayer", (data) => {
      console.log("New player joined:", data);
      this.joinedPlayers.push(data.player);
      this.responseMessage = data.message;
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
</style>
