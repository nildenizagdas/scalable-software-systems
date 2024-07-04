const Quiz = require("../models/Quiz");
const Session = require("../models/Session")
module.exports = (socket, playerNamespace) => {
  socket.on("startGame", async (data, callback) => {
    const { session_id } = data;
    try {
      console.log("${session_id}-player");
      playerNamespace.to(`${session_id}-player`).emit("GameStarted", {
        success: true,
        message: "Host has started the Game",
      });
      callback({
        success: true,
        message: "Game was started",
      });

      const session = await Session.findById(session_id);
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
