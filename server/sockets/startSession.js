const Quiz = require("../models/Quiz");
const Session = require("../models/Session");
const User = require("../models/User");
const mongoose = require("mongoose");

module.exports = (socket) => {
  socket.on("startSession", async (data, callback) => {
    const { quizId, socketId } = data;
    const { userId } = socket.decoded;

    try {
      if (!mongoose.Types.ObjectId.isValid(userId)) {
        callback({
          success: false,
          message: "Invalid userId",
          userId: userId,
        });
        return;
      }
      if (!mongoose.Types.ObjectId.isValid(quizId)) {
        callback({
          success: false,
          message: "Invalid quizId",
          quizId: quizId,
        });
        return;
      }

      const user = await User.findById(userId);
      if (!user) {
        callback({ success: false, message: "User not found" });
        return;
      }

      user.isConnected = true;
      user.hostSocket = socketId;
      await user.save();

      const session = new Session({
        Host: userId,
        Quiz: quizId,
        Players: [],
        playerSocket: [],
      });
      await session.save();
      socket.join(`${userId}-user`);

      callback({
        success: true,
        message: "Game has started!",
        token: userId,
        sessionId: session._id,
        pin: session.pin,
      });
    } catch (error) {
      console.error("Error starting game:", error);
      callback({
        success: false,
        message: "An error occurred while starting the game",
      });
    }
  });
};
