const Session = require("../models/Session");
const User = require("../models/User");
module.exports = (socket) => {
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
      socket.emit("joinedSession", {
        message: `the session was successfully deleted`,
      });
      io.to(`${sessionId} - player`).emit("newQuestion", {
        message: "the host deleted the session abord",
      });
    } catch (findError) {
      console.error("fatal error", findError);
      socket.emit("error", {
        message: "something didnt work cant say what, have fun debugging.",
      });
    }
  });
};
