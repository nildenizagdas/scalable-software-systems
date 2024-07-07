const Session = require("../models/Session");
const Player = require("../models/Player");
const Result = require("../models/Quiz_Result");
const Quiz = require("../models/Quiz");
const { calculateScore } = require("../controllers/Utils");
const User = require("../models/User");

module.exports = (socket, userNamespace) => {
  socket.on("submit_answer", async (data) => {
    try {
      const { sessionId, answer, token } = data;
      const session = await Session.findById(sessionId);

      if (!session) {
        socket.emit("error", { message: "Session not found" });
        return;
      }

      const player = await Player.findById(token);
      if (!player) {
        socket.emit("error", { message: "Player not found" });
        return;
      }

      const submission_time = Date.now();
      const responseStartTime = session.AnswerTime;
      const time = (submission_time - responseStartTime) / 1000;

      const quiz = await Quiz.findById(session.Quiz);
      const question = quiz.questions[session.questionIndex];
      const score = await calculateScore(question._id, answer, time);

      player.score += score;

      const result = new Result({
        Player: token,
        score,
        time,
        questionId: question._id,
        quizId: session.Quiz,
        sessionId: session._id,
        selectedAnswer: answer,
      });

      await player.save();
      await result.save();

      socket.emit("AnswerSubmitted", {
        message: "Your answer has been submitted",
      });

      userNamespace
        .to(`${session.Host}-user`)
        .emit("answerSubmit", { message: "user submitted answer" });
    } catch (error) {
      console.error("Error handling submit_answer:", error);
      socket.emit("error", {
        message: "An error occurred while submitting the answer",
      });
    }
  });
};
