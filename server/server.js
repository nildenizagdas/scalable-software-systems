require("dotenv").config();
const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
const { instrument } = require("@socket.io/admin-ui"); // Import the instrument function
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const Player = require("./models/Player");

const { authenticateSocket } = require("./middleware/authenticate");

const userRouter = require("./routes/userRouter.js");
const quizRouter = require("./routes/quizRouter.js");
const authRouter = require("./routes/authRouter.js");
const resultRouter = require("./routes/resultRouter.js");
const app = express();

//const reconnectPlayerHandler = require("./sockets/reconnect");
//const disconnectHandler = require("./sockets/disconnect");
const joinSessionHandler = require("./sockets/joinSession");
const startSessionHandler = require("./sockets/startSession");
const startGameHandler = require("./sockets/startGame");
const deleteSessionHandler = require("./sockets/deleteSession");
const showResultHandler = require("./sockets/showResult");
const submitAnswerHandler = require("./sockets/submitAnswer");
const answerOptions = require("./sockets/answerOptions");
const sendQuestion = require("./sockets/sendQuestion");

app.use(cors()); // to allow cross origin requests

app.use(bodyParser.json()); // to convert the request into JSON

let mongoUrl =
  process.env.MONGODB_URL ||
  "mongodb+srv://3sprojectpp:Kah00t1stTeuer%21@test-cluster.vujnbgr.mongodb.net/?retryWrites=true&w=majority&appName=test-cluster";

mongoose
  .connect(mongoUrl)
  .then(() => console.log("MongoDB connected..."))
  .catch((err) => console.log(err));

app.use("/api/", userRouter);
app.use("/api/", authRouter);
app.use("/api/", quizRouter);
app.use("/api/", resultRouter);

const server = http.createServer(app);

let PORT = process.env.SERVER_PORT || 3000;
server.listen(PORT, "0.0.0.0", () => {
  console.log(`Server and Socket.IO running at http://localhost:${PORT}`);
});

const io = new Server(server, {
  connectionStateRecovery: {
    // The default values below are meant to be changed
    maxDisconnectionDuration: 2 * 60 * 1000, // 2 minutes
    skipMiddlewares: true, // when the transport is upgraded during a reconnection, the middlewares will not be called again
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

const userToPlayer = new Map();
const playerToUser = new Map();

// Player Namespace
playerNamespace.on("connection", async (socket) => {
  const playertoken = socket.handshake.query.playertoken;
  if (playertoken) {
    const player = await Player.findById(playertoken);

    console.log("playertoken", playertoken, "socketId", socket.id);
    if (player) {
      player.socketId = socket.id;
      socket.join(`${player.sessionId}-player`);
      player.save();
      console.log("was updated");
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

  // socket.on("room joined", (attemptNumber) => {
  //   console.log(`Client reconnected: ${socket.id}, attempt: ${attemptNumber}`);
  // });

  socket.on("disconnect", async () => {
    // const { userId } = socket.decoded;
    // const user = await User.findById(userId);
    // user.isConnected = false;
    //await user.save();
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
