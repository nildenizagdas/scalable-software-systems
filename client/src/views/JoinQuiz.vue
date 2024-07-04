<template>
  <div class="main-body">
    <h1 class="text-4xl text-center mb-4 font-krabby">Join a quiz</h1>
    <div v-if="!pin && !pinEntered">
      Enter Game PIN:
      <input
        v-model="accessPin"
        type="text"
        placeholder="Game PIN"
        class="search-bar mb-4 p-2 border-2 border-blue-500 rounded-lg w-full"
      />
      <button class="default-btn play-btn" @click="enterPin()">Continue</button>
    </div>
    <div v-else>
      Choose a Name:
      <input
        v-model="playerName"
        type="text"
        placeholder="Player Name"
        class="search-bar mb-4 p-2 border-2 border-blue-500 rounded-lg w-full"
      />
      <button class="default-btn play-btn" @click="emitJoinSession()">
        Join!
      </button>
    </div>
  </div>
</template>

<script>
import { playerSocket } from "../socket"; // Import the socket instance
import { setCookie } from "../helpers";

export default {
  name: "JoinQuiz",
  props: {
    pin: String,
  },
  data() {
    return {
      pinEntered: false,
      accessPin: "",
      playerName: "",
      
    };
  },
  mounted() {
    if (this.pin) {
      this.accessPin = this.pin;
      this.enterPin();
    }
  },
  methods: {
    enterPin() {
      playerSocket.emit(
        "existsSession",
        {
          pin: this.accessPin,
        },
        (response) => {
          if (response.success) {
            this.pinEntered = true;
            localStorage.setItem("pin", JSON.stringify(this.accessPin));
          } else {
            alert("Game PIN could not be recognized!");
          }
        }
      );
    },
    emitJoinSession() {
      if (!this.accessPin || !this.playerName) {
        alert("Please enter both a PIN and a Player Name.");
        return;
      }
      playerSocket.emit("joinSession", {
        pin: this.accessPin, // JSON.parse(localStorage.getItem('pin')),
        nickname: this.playerName,
        socketId: playerSocket.id,
      });

      playerSocket.on("error", (error) => {
        console.error("Received error from server:", error);
        alert("Maybe an error (wip): " + error.message);
      });

      playerSocket.on("joinedSession", (data) => {//fucking int feed
        console.log(data.message);
        if (data.token) {
          setCookie("player_uuid", data.token);
        }
        this.$router.push({
          name: "WaitingRoom",
          params: {
          playerName: this.playerName,
          sessionId: data.sessionId
          },
          query: {
            playerId: data.token
          }
        });
      });
    },
  },
};
</script>

<style scoped></style>
