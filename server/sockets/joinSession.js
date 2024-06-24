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

      console.log("Checking nickname uniqueness for", nickname);
      if (session.Players.some((player) => player.nickname === nickname)) {
        socket.emit("error", { message: "Use a different username" });
        return;
      }

      try {
        console.log("Creating player");
        const player = new Player({
          nickname: nickname,
          socketId: socket.id,
          sessionId: session._id,
        });
        await player.save();
        console.log("Player saved:", player);

        session.Players.push(player);
        console.log("Player added to session, saving session.");

        try {
          await session.save();
          console.log("Session updated successfully.");

          socket.join(`${session._id}-player`);
          console.log("Socket joined room for session.");

          socket.to(session.hostSocket).emit("newPlayer", { nickname });
          console.log("New player event emitted to host socket.");

          socket.emit("joinedSession", {
            message: `A player joined`,
            token: player._id,
            sessionId: session._id,
          });
          console.log(`Client joined session: ${session._id}`);
        } catch (sessionError) {
          console.error("Error saving session:", sessionError);
          socket.emit("error", {
            message: "Failed to update session data.",
          });
        }
      } catch (playerError) {
        console.error("Error creating player:", playerError);
        socket.emit("error", {
          message: "Failed to create player.",
        });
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
        message: "An error occurred while finding the session.",
      });
    }
  });
};
