const Session = require("../models/Session");
const User = require("../models/User");
module.exports = (socket) => {
  socket.on("startGame", async (data) => {
    const { user_id, quiz_id } = data;

    try {
      const session = new Session({
        Host: user_id,
        Quiz: quiz_id,
        Players: [],
        playerSocket: [],
      });
      await session.save();
      const user = await User.findById(user_id);
      if (!user) {
        socket.emit("error", { message: "user not found" });
        return;
      }
      user.isConnected = true;
      user.hostSocket = socket.id;
      await user.save();

      io.emit("gameStarted", {
        message: "Game has started!",
        token: user_id,
        session_id: session._id,
        pin: session.pin,
      });
    } catch (error) {
      console.error("Error starting game:", error);
      socket.emit("error", {
        message: "An error occurred while starting the game",
      });
    }
  });
};
