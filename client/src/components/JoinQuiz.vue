<template>
  <div class="main-body w-full mt-10">
    <h1 class="text-4xl text-center mb-4 font-krabby">Join a quiz</h1>

    <!-- ENTER PIN -->
    <div v-if="!pin && !pinEntered">
      <input
        v-model="accessPin"
        type="text"
        placeholder="Game PIN"
        class="search-bar mb-4 p-2 border-2 border-blue-500 rounded-lg w-full" />

      <button
        v-if="!validPinLength"
        class="mt-4 text-lg bg-gray-300 text-gray-600 font-bold py-2 px-12 rounded cursor-default"
        title="Enter a valid PIN">
        Continue
      </button>
      <button
        v-else
        class="mt-4 text-lg bg-yellow-300 text-gray-600 hover:bg-yellow-400 font-bold py-2 px-12 rounded"
        @click="enterPin()">
        Continue
      </button>
    </div>

    <!-- CHOOSE NAME -->
    <div v-else>
      Choose a Name:
      <input
        v-model="playerName"
        type="text"
        placeholder="Player Name"
        class="search-bar mb-4 p-2 border-2 border-blue-500 rounded-lg w-full" />

      <span v-if="playerName == ''">
        <button
          class="mt-4 text-lg bg-gray-300 text-gray-600 font-bold py-2 px-12 rounded cursor-default"
          title="Enter a username">
          Join!
        </button>
      </span>
      <span v-else>
        <button
          class="mt-4 text-lg bg-yellow-300 text-gray-600 hover:bg-yellow-400 font-bold py-2 px-12 rounded"
          @click="emitJoinSession()">
          Join!
        </button>
      </span>
    </div>
  </div>
</template>

<script>
import { playerSocket } from "../socket"; // Import the socket instance
import { userStorage as user } from "../globalStorage.js";
import { setCookie } from '../helpers'

export default {
  name: "JoinQuiz",
  props: {
    pin: String,
  },
  data() {
    return {
      pinEntered: false,
      accessPin: "",
      playerName: user.name,
    };
  },
  mounted() {
    if (this.pin) {
      this.accessPin = this.pin;
      this.enterPin();
    }
  },
  computed: {
    validPinLength() {
      return this.accessPin.length === 6;
    },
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
          } else {
            alert("Invalid PIN!");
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
        pin: this.accessPin, // JSON.stringify(localStorage.getItem('pin')),
        nickname: this.playerName,
        socketId: playerSocket.id,
      });

      playerSocket.on("error", (error) => {
        console.error("Received error from server:", error);
        alert("Maybe an error (wip): \n" + error.message);
      });

      playerSocket.on("joinedSession", (data) => {
        console.log(data.message);

        localStorage.setItem("playerName", JSON.stringify(this.playerName));
        localStorage.setItem("playerId", JSON.stringify(data.token));
        setCookie("playertoken", data.token);
        this.$router.push({
          name: "PlayerLobby",
          params: {
            sessionId: data.sessionId,
          },
        });
      });
    },
  },
};
</script>

<style scoped></style>
