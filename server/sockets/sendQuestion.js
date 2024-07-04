const Session = require("../models/Session");
const Quiz = require("../models/Quiz");
const Question = require("../models/Question");
module.exports = (socket, playerNamespace) => {
  socket.on("sendQuestion", async (data) => {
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
        console.log(index);
        socket.emit("finishedPlaying", { message: "there are no questions anymore" });
        return;
      }

      questionID = quiz.questions[index];
      question = await Question.findById(questionID);
      if (!question) {
        console.log("fuck me");
      }
      //console.log(question);
      const question_text = question.question;
      const read_time = question.read_time;

      socket.emit("newQuestion", {
        message: "Next Question",
        question_text,
        read_time,
      });
      console.log(
        "the sessionId and playernamespace",
        sessionId,
        playerNamespace
      );
      playerNamespace.to(`${sessionId}-player`).emit("reading_Time", {
        message: "Time for reading the question",
        read_time,
      });
    } catch (error) {
      console.error("Error sending question:", error);
      socket.emit("error", {
        message: "An error occurred while sending the question",
      });
    }
  });
};
