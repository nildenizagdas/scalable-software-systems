const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
const { instrument } = require("@socket.io/admin-ui"); // Import the instrument function
const mongoose = require("mongoose");
const bodyParser = require("body-parser");

const {
  authenticateToken,
  authenticateSocket,
} = require("./middleware/authenticate");

const userRouter = require("./routes/userRouter.js");
const quizRouter = require("./routes/quizRouter.js");
const authRouter = require("./routes/authRouter.js");
const resultRouter = require("./routes/resultRouter.js");
const app = express();

//const reconnectPlayerHandler = require("./sockets/reconnect");
//const disconnectHandler = require("./sockets/disconnect");
const joinSessionHandler = require("./sockets/joinSession");
const startGameHandler = require("./sockets/startSession");
const deleteSessionHandler = require("./sockets/deleteSession");
//const showResultHandler = require("./sockets/showResult");
//const submitAnswerHandler = require("./sockets/submitAnswer");
//const answerOptions = require("./sockets/answerOptions");
//const sendQuestion = require("./sockets/sendQuestion");

app.use(cors()); // to allow cross origin requests

app.use(bodyParser.json()); // to convert the request into JSON

let mongoUrl =
  "mongodb+srv://3sprojectpp:Kah00t1stTeuer%21@test-cluster.vujnbgr.mongodb.net/?retryWrites=true&w=majority&appName=test-cluster";

mongoose
  .connect(mongoUrl)
  .then(() => console.log("MongoDB connected..."))
  .catch((err) => console.log(err));

app.use("/api/", userRouter);
app.use("/api/", authRouter);
app.use("/api/", quizRouter);
app.use(authenticateToken);
app.use("/api/", resultRouter);

const server = http.createServer(app);

let PORT = 3000;
server.listen(PORT, "0.0.0.0", () => {
  console.log(`Server and Socket.IO running at http://localhost:${PORT}`);
});

const io = new Server(server, {
  connectionStateRecovery: {},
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

playerNamespace.on("connection", (socket) => {
  joinSessionHandler(socket);

  socket.on("disconnect", () => {
    console.log("Client disconnected");
  });
  socket.on("error", (err) => {
    if (err && err.message === "unauthorized event") {
      socket.disconnect();
    }
  });
});

userNamespace.use((socket, next) => {
  authenticateSocket(socket, next);
});

userNamespace.on("connection", (socket) => {
  //reconnectPlayerHandler(socket);
  //disconnectHandler(socket);
  startGameHandler(socket);
  deleteSessionHandler(socket);
  //showResultHandler(socket);
  //submitAnswerHandler(socket);
  //sendQuestion(socket);
  //answerOptions(socket);

  socket.on("disconnect", () => {
    console.log("Client disconnected");
  });
  socket.on("error", (err) => {
    if (err && err.message === "unauthorized event") {
      socket.disconnect();
    }
  });
});
