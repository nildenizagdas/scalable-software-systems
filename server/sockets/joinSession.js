const Session = require("../models/Session");
const Player = require("../models/Player");
const User = require("../models/User");

module.exports = (socket, userNamespace) => {
  socket.on("existsSession", async ({ pin }, callback) => {
    try {
      const session = await Session.findOne({ pin });
      if (!session) {
        callback({
          success: false,
          message: "the doesn't session exist",
          sessionId: session._id,
        });
        return;
      }
      callback({
        success: true,
        message: "the session exist",
        sessionId: session._id,
      });
    } catch (error) {
      console.error("Error during session join:", error);
      callback({
        success: false,
        message: "An error occurred while joining the session.",
      });
    }
  });
  socket.on("joinSession", async ({ pin, nickname, socketId }) => {
    try {
      const session = await Session.findOne({ pin });
      if (!session) {
        socket.emit("error", { message: "Session not found" });
        return;
      }

      if (session.Players.some((player) => player.nickname === nickname)) {
        socket.emit("error", {
          message: "Nickname already taken, use a different username",
        });
        return;
      }

      const player = new Player({
        nickname,
        socketId: socketId,
        sessionId: session._id,
      });

      await player.save();
      session.Players.push(player);
      await session.save();

      socket.join(`${session._id}-player`);

      const user = await User.findById(session.Host);
      if (!user) {
        socket.emit("error", { message: "Host not found" });
        return;
      }
      console.log("hey");
      function isSocketConnected(namespace, socketId) {
        return !!namespace.sockets.get(socketId);
      }

      // Usage example
      userNamespace.to(user.hostSocket).emit("newPlayer", { nickname });
      if (isSocketConnected(userNamespace, user.hostSocket)) {
        userNamespace.to(user.hostSocket).emit("newPlayer", { nickname });
      } else {
        console.log("Host socket not connected");
        socket.emit("error", { message: "Host not currently connected" });
      }
      //socket.to(user.hostSocket).emit("newPlayer", { nickname });
      // socket.to(user.hostSocket).emit("newPlayer", {
      //   nickname,
      // });
      //io.of("/user").to(user.hostSocket).emit("newPlayer", { nickname });

      socket.emit("joinedSession", {
        message: "You have joined the session.",
        token: player._id,
        sessionId: session._id,
      });

      console.log(`Client ${nickname} joined session: ${session._id}`);
    } catch (error) {
      console.error("Error during session join:", error.message);
      socket.emit("error", {
        message: "An error occurred while joining the session.",
      });
    }
  });
};
