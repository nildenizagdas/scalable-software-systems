const Session = require("../models/Session");
const Player = require("../models/Player");

module.exports = (socket) => {
  socket.on("joinSession", async (data) => {
    const { nickname, pin } = data;
    try {
      const session = await Session.findOne({ pin: pin }).exec();

      if (!session) {
        socket.emit("error", { message: "Session not found" });
        return;
      }
      if (!isNicknameUnique(session, nickname)) {
        socket.emit("error", { message: "use a different us ername" });
        return;
      }

      if (session.pin !== pin) {
        socket.emit("error", { message: "incorrect PIN" });
        return;
      }
      const player = new Player({
        nickname: nickname,
        socketId: socket.id,
        sessionId: session._id,
      });
      await player.save();

      session.Players.push(player);
      await session.save();

      socket.join(`${session._id}-player`);
      socket.to(session.hostSocket).emit("newPlayer", { nickname });

      socket.emit("joinedSession", {
        message: `A player joined`,
        token: player._id,
        sessionId: session._id,
      });
      console.log(`Client joined session: ${sessionId}`);
    } catch (error) {
      console.error("Error joining game:", error);
      socket.emit("error", {
        message: "An error occurred while joining the game",
      });
    }
  });
};
