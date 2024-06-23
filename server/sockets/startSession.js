const Session = require("../models/Session");
const User = require("../models/User");
const mongoose = require("mongoose");

module.exports = (socket) => {
  socket.on("startGame", async (data) => {
    const { user_id, quiz_id } = data;

    try {
      if (!mongoose.Types.ObjectId.isValid(user_id)) {
        socket.emit("startGameError", { message: "Invalid user_id" });
        return;
      }

      if (!mongoose.Types.ObjectId.isValid(quiz_id)) {
        socket.emit("Invalid quiz_id", { quiz_id: quiz_id });
        return;
      }

      const user = await User.findById(user_id);

      if (!user) {
        socket.emit("userNotFound", { user_id: user_id });
        return;
      }

      //if (user.isConnected === true) {
      //  socket.emit("error", { message: "User is already connected" });
      //  return;
      //}

      user.isConnected = true;
      user.hostSocket = socket._id;
      await user.save();

      const session = new Session({
        Host: user_id,
        Quiz: quiz_id,
        Players: [],
        playerSocket: [],
      });
      await session.save();

      socket.emit("gameStarted", {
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
