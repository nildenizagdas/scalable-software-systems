const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require('socket.io');

const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");

const {authenticateToken} = require("./middleware/authenticate"); // Require Socket.IO
const userRouter = require("./routes/userRouter.js");
const quizRouter = require("./routes/quizRouter.js");
const authRouter = require("./routes/authRouter.js");
const resultRouter = require("./routes/resultRouter.js");
// const socketStuff = require("./sockets/index.js");

const cookieParser = require("cookie-parser");
const http = require("http");
const socketIo = require("socket.io");
const {authenticateToken} = require("./middleware/authenticate"); 

app.use(cors()); // to allow cross origin requests
app.use(bodyParser.json()); // to convert the request into JSON
app.use(cookieParser());

let mongoUrl =
  "mongodb+srv://3sprojectpp:Kah00t1stTeuer%21@test-cluster.vujnbgr.mongodb.net/?retryWrites=true&w=majority&appName=test-cluster";

mongoose
  .connect(mongoUrl)
  .then(() => console.log("MongoDB connected..."))
  .catch((err) => console.log(err));

app.use("/api/", userRouter);
app.use("/api/", authRouter);
app.use("/api/", quizRouter);
app.use(authenticateToken)
app.use("/api/", resultRouter);

// Create an HTTP server and wrap the Express app
const server = http.createServer(app);
// Attach Socket.IO to the server
const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

let PORT = 3000;


io.on("connection", (socket) => {
  console.log("New client connected");

  socket.on("disconnect", () => {
    console.log("Client disconnected");
  });
});

const serverInstance = app.listen(PORT, "0.0.0.0", () => {
  console.log(`App listening at http://localhost:${PORT}`);
});

io.listen(serverInstance)

module.exports = {app, io};
