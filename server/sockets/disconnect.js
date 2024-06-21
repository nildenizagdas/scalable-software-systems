const Player = require("../models/Player");
const User = require("../models/User");
module.exports = (socket) => {
  socket.on("disconnect", async (data) => {
    const { token } = data;
    try {
      const host = await User.findById(token);
      if (host) {
        host.isConnected = false;
        await host.save();
        console.log(`Host ${host.username} disconnected`);
      }
      const player = await Player.findById({ token });
      if (player) {
        player.isConnected = false;
        await player.save();
        console.log(`Player ${player.nickname} disconnected`);
      }
    } catch (error) {
      console.error("Error handling disconnect:", error);
    }
  });
};
