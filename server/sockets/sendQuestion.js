const Session = require("../models/Session");
const Quiz = require("../models/Quiz");
module.exports = (socket) => {
  socket.on("sendQuestion", async (data) => {
    console.log("here we go");
    const { sessionId } = data;
    try {
      //todo check if request is from Host
      const session = await Session.findById(sessionId);
      if (!session) {
        socket.emit("error", { message: "Session not found" });
        return;
      }

      const quizId = session.Quiz;
      const quiz = await Quiz.findById(quizId);
      if (!quiz) {
        socket.emit("error", { message: "Quiz not found" });
        return;
      }
      index = session.questionIndex;

      if (index >= quiz.questions.length) {
        socket.emit("error", { message: "there are no questions anymore" });
        return;
      }

      const question = quiz.questions[index];
      const question_text = question.question_text;
      const read_time = question.read_time;
      console.log("question text", question_text);

      socket.emit("newQuestion", {
        message: "Next Question",
        question_text,
        read_time,
      });
      // io.to(`${sessionId}-player`).emit("reading_Time", {
      //   message: "Time for reading the question",
      //   read_time,
      // });
    } catch (error) {
      console.error("Error sending question:", error);
      socket.emit("error", {
        message: "An error occurred while sending the question",
      });
    }
  });
};
