const Quiz = require("../models/Quiz");
const Session = require("../models/Session");
const User = require("../models/User");
const mongoose = require("mongoose");

module.exports = (socket) => {
  socket.on("startSession", async (data, callback) => {
    const { quiz_id, socketId } = data;
    const { user_id } = socket.decoded;

    try {
      console.log("start game quiz id", quiz_id);
      if (!mongoose.Types.ObjectId.isValid(user_id)) {
        callback({
          success: false,
          message: "Invalid user_id",
          user_id: user_id,
        });
        return;
      }
      if (!mongoose.Types.ObjectId.isValid(quiz_id)) {
        callback({
          success: false,
          message: "Invalid quiz_id",
          quiz_id: quiz_id,
        });
        return;
      }

      const user = await User.findById(user_id);
      if (!user) {
        callback({ success: false, message: "User not found" });
        return;
      }

      user.isConnected = true;
      user.hostSocket = socketId;
      await user.save();

      const session = new Session({
        Host: user_id,
        Quiz: quiz_id,
        Players: [],
        playerSocket: [],
      });
      await session.save();
      socket.join(user_id);

      callback({
        success: true,
        message: "Game has started!",
        token: user_id,
        session_id: session._id,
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
