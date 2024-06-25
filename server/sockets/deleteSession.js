const Session = require("../models/Session");
const User = require("../models/User");
module.exports = (socket,io) => {
  socket.on("deleteSession", async (data) => {
    const { sessionId, userID } = data;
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
      const result = await User.findByIdAndDelete(id);
      if (!session.Host.equals(userID)) {
        socket.emit("error", {
          message: "fbi open up, u dont have permission to delete this session",
        });
        return;
      }
      if (!result) {
        socket.emit("error", { message: "mission failed" });
        return;
      }
      socket.emit("sessionDeleted", {
        message: "The session was successfully deleted.",
      });

      // Broadcast to all players in the session
      io.to(`${sessionId}-player`).emit("sessionEnded", {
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
