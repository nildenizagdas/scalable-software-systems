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
    } catch (error) {
      console.error("Error starting game:", error);
      callback({
        success: false,
        message: "An error occurred while starting the game",
      });
    }
  });
};
