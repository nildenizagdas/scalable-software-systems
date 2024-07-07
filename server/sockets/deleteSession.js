const Session = require("../models/Session");
const User = require("../models/User");
module.exports = (socket, playerNamespace) => {
  socket.on("deleteSession", async (data) => {
    const { sessionId } = data;
    console.log("we delete our session");
    try {
      const session = await Session.findById(sessionId);
      if (!session) {
        socket.emit("error", { message: "the fuck ur doing" });
        return;
      }
      const user = await User.findById(session.Host);
      if (!user) {
        socket.emit("error", { message: "user doesnt exist" });
        return;
      }
      const deletSession = await Session.findByIdAndDelete(sessionId);
      if (!deletSession) {
        socket.emit("error", {
          message: "deletion of session failed",
        });
        return;
      }
      socket.emit("sessionDeleted", {
        message: "The session was successfully deleted.",
      });

      // Broadcast to all players in the session
      playerNamespace.to(`${sessionId}-player`).emit("sessionEnded", {
        message: "The session has been deleted by the host.",
      });
    } catch (findError) {
      console.error("fatal error", findError);
      socket.emit("error", {
        message: "something didnt work cant say what, have fun debugging.",
      });
    }
  });
};
