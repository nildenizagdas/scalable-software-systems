const Quiz = require("../models/Quiz");
const Session = require("../models/Session")
module.exports = (socket, playerNamespace) => {
  socket.on("startGame", async (data, callback) => {
    const { sessionId } = data;
    try {
      playerNamespace.to(`${sessionId}-player`).emit("GameStarted", {
        success: true,
        message: "Host has started the Game",
      });
      callback({
        success: true,
        message: "Game was started",
      });

      const session = await Session.findById(sessionId);
      let quiz = await Quiz.findById(session.Quiz);
      quiz.played = true;
      await quiz.save()
    } catch (error) {
      console.error("Error starting game:", error);
      callback({
        success: false,
        message: "An error occurred while starting the game",
      });
    }
  });
};
