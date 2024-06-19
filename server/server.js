const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const userRouter = require("./routes/userRouter.js");
const quizRouter = require("./routes/quizRouter.js");
const authRouter = require("./routes/authRouter.js");
const resultRouter = require("./routes/resultRouter.js");

const cookieParser = require("cookie-parser");
const http = require("http");
const socketIo = require("socket.io");
const {authenticateToken} = require("./middleware/authenticate"); // Require Socket.IO

app.use(cors()); // to allow cross origin requests
app.use(bodyParser.json()); // to convert the request into JSON
app.use(cookieParser());

let mongoUrl =
  "mongodb+srv://3sprojectpp:Kah00t1stTeuer%21@test-cluster.vujnbgr.mongodb.net/?retryWrites=true&w=majority&appName=test-cluster";
let PORT = 3000;

mongoose
  .connect(mongoUrl)
  .then(() => console.log("MongoDB connected..."))
  .catch((err) => console.log(err));

app.use("/api/", userRouter);
app.use("/api/", authenticateToken, quizRouter);
app.use("/api/", authenticateToken, authRouter);
app.use("/api/", authenticateToken, resultRouter);

// Create an HTTP server and wrap the Express app
const server = http.createServer(app);

// Attach Socket.IO to the server
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  console.log("New client connected");

  socket.on("disconnect", () => {
    console.log("Client disconnected");
  });
});

// app.listen(PORT, () => console.log(`App listening at http://localhost:${PORT}`))
app.listen(PORT, "0.0.0.0", () => {
  console.log(`App listening at http://localhost:${PORT}`);
});

module.exports = {app, io};
