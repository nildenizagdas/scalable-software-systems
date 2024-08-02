const Session = require("../models/Session");
const Quiz = require("../models/Quiz");
const Question = require("../models/Question");
module.exports = (socket, playerNamespace) => {
  socket.on("showAnswerOptions", async (data) => {
    const { sessionId } = data;
    try {
      let session = await Session.findById(sessionId);
      const timestamp = Date.now();

      if (!session) {
        socket.emit("error", { message: "Session not found" });
        return;
      }

      session.AnswerTime = timestamp;

      const quizId = session.Quiz;
      const quiz = await Quiz.findById(quizId);
      if (!quiz) {
        socket.emit("error", { message: "Quiz not found" });
        return;
      }
      const question_index = session.questionIndex;

      if (question_index >= quiz.questions.length) {
        socket.emit("finishedPlaying", { message: "there are no questions anymore" });
        return;
      }

      const questionID = quiz.questions[question_index];
      let question = await Question.findById(questionID);
      // console.log(question);
      const answerText = question.answers.map((item) => item.text);

      const answer_time = question.answer_time;
      await session.save();
      // console.log("sending Answers");
      socket.emit("newAnswers", {
        message: "Answers",
        answerText,
        answer_time,
      });
      playerNamespace.to(`${sessionId}-player`).emit("Answer_time", {
        message: "the answer time has started, select a answer",
        answer_time,
        answerText,
      });
    } catch (error) {
      console.error("Error sending answers:", error);
      socket.emit("error", {
        message: "An error occurred while sending the answers",
      });
    }
  });
};
