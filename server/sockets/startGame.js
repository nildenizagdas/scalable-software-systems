module.exports = (socket, playerNamespace) => {
  socket.on("startGame", async (callback) => {
    try {
      playerNamespace.emit("GameStart", {
        message: "Host has started the Game",
        success: true,
      });
      callback({
        success: true,
        message: "Game was started",
      });
    } catch (error) {
      console.error("Error starting game:", error);
      //callback({
      //  success: false,
      //  message: "An error occurred while starting the game",
      //});
    }
  });
};
