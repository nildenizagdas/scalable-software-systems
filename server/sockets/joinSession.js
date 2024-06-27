const Session = require("../models/Session");
const Player = require("../models/Player");
const User = require("../models/User")

module.exports = (socket) => {
  socket.on("joinSession", async ({ nickname, pin }) => {
    try {
      const session = await Session.findOne({ pin }).exec();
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
        socketId: socket.id,
        sessionId: session._id,
      });

      await player.save();
      session.Players.push(player);
      await session.save();

      // Join and notify
      socket.join(`${session._id}-player`);

      // FIXME:
      const user = await User.findById(session.Host);
      socket.to(user.hostSocket).emit("newPlayer", { nickname });

      socket.emit("joinedSession", {
        message: "You have joined the session",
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
