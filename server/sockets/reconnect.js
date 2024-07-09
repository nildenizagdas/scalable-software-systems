const User = require("../models/User");
const Player = require("../models/Player");

module.exports = (socket) => {
  // console.log("Reconnect event received", data);
  socket.on("reconnectPlayer", async (data) => {
    const token = socket.handshake.query.playertoken;
    try {
      const host = await User.findById(token);
      if (host) {
        host.hostSocket = socket.id;
        host.isConnected = true;
        await host.save();
        socket.join(`${socket.id}-host`);
        socket.emit("reconnected", { message: "Reconnected successfully" });
        return;
      }
      const player = await Player.findById(token);
      if (player) {
        player.socketId = socket.id;
        player.isConnected = true;
        await player.save();
        socket.join(`${player.sessionId}-player`);
        socket.emit("reconnected", { message: "Reconnected successfully" });
      } else {
        socket.emit("error", { message: "Player not found" });
      }
    } catch (error) {
      console.error("Reconnection error:", error);
      socket.emit("error", { message: "Error handling reconnection" });
    }
  });
};
