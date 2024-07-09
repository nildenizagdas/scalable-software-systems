const { Server } = require("socket.io");
const { instrument } = require("@socket.io/admin-ui"); // Import the instrument function
const Player = require("./models/Player");
const {
  authenticateSocket,
} = require("./middleware/authenticate");

const joinSessionHandler = require("./sockets/joinSession");
const startSessionHandler = require("./sockets/startSession");
const startGameHandler = require("./sockets/startGame");
const deleteSessionHandler = require("./sockets/deleteSession");
const showResultHandler = require("./sockets/showResult");
const submitAnswerHandler = require("./sockets/submitAnswer");
const answerOptions = require("./sockets/answerOptions");
const sendQuestion = require("./sockets/sendQuestion");

const userToPlayer = new Map();
const playerToUser = new Map();

function setupSocketServer(server) {
  const io = new Server(server, {
    connectionStateRecovery: {
      maxDisconnectionDuration: 2 * 60 * 1000, // 2 minutes
      skipMiddlewares: true,
    },
    cors: {
      origin: [
        "http://localhost:8080",
        "http://192.168.178.113:8080",
        "https://admin.socket.io",
      ],
      credentials: true,
    },
    allowEIO3: true, // false by default
  });
  
  instrument(io, {
    auth: false, // Consider using 'auth: true' for production
  });

  const userNamespace = io.of("/user");
  const playerNamespace = io.of("/player");

  // Player Namespace
  playerNamespace.on("connection", async (socket) => {
    const playertoken = socket.handshake.query.playertoken;
    if (playertoken) {
      const player = await Player.findById(playertoken);

      if (player) {
        player.socketId = socket.id;
        socket.join(`${player.sessionId}-player`);
        player.save();
      }
    }

    joinSessionHandler(socket, userNamespace);
    submitAnswerHandler(socket, userNamespace);

    socket.on("linkToUser", (userId) => {
      const userSocketId = userToPlayer.get(userId);
      playerToUser.set(socket.id, userSocketId);
    });

    socket.on("disconnect", () => {
      const userId = playerToUser.get(socket.id);
      userToPlayer.delete(userId);
      playerToUser.delete(socket.id);
      console.log("Player Client disconnected");
    });

    socket.on("error", (err) => {
      console.error("Player namespace error:", err);
      socket.disconnect();
    });
  });

  userNamespace.use((socket, next) => {
    authenticateSocket(socket, next);
  });

  userNamespace.on("connection", (socket) => {
    const { userId } = socket.decoded;
    console.log("new", userId, socket.data);
    if (socket.recovered) {
      const { userId } = socket.decoded;
      console.log("ding dong", userId);
    }
    startSessionHandler(socket);
    startGameHandler(socket, playerNamespace);
    deleteSessionHandler(socket, playerNamespace);
    showResultHandler(socket, playerNamespace);

    sendQuestion(socket, playerNamespace);
    answerOptions(socket, playerNamespace);

    socket.on("linkToPlayer", (playerId) => {
      userToPlayer.set(socket.id, playerId);
      playerToUser.set(playerId, socket.id);
    });

    socket.on("disconnect", async () => {
      const playerId = userToPlayer.get(socket.id);
      userToPlayer.delete(socket.id);
      playerToUser.delete(playerId);
      console.log("User Client disconnected");
    });

    socket.on("error", (err) => {
      console.error("User namespace error:", err);
      socket.disconnect();
    });
  });
}

module.exports = { setupSocketServer };
