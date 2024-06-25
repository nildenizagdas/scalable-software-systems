const Session = require("../models/Session");
const Player = require("../models/Player");
const Result = require("../models/Quiz_Result");
const Quiz = require("../models/Quiz");
const { calculateScore } = require("../controllers/Utils");
module.exports = (socket) => {
  socket.on("submit_answer", async (data) => {
    const { sessionId, answer, token } = data;
    const session = await Session.findById(sessionId);

    if (!session) {
      socket.emit("error", { message: "Session not found" });
      return;
    }
    const player = await Player.findById(token);
    if (!player) {
      socket.emit("error", { message: "who the fuck are u?" });
      return;
    }

    const submission_time = Date.now();
    const responseStartTime = questionTimestamps[sessionId];
    const time = submission_time - responseStartTime;
    //
    const quiz = await Quiz.findById(session.Quiz);
    const question = quiz.questions[session.questionIndex];
    //calculate score of the submitted answer
    score = calculateScore(question._id, answer, time);
    player.score = player.score + score;
    const result = new Result({
      Player: token,
      score,
      time,
      selectedAnswer: answer,
    });
    await player.save();
    await result.save();
    io.to(socket.id).emit("AnswerSubmitted", {
      message: "Your answer has been submitted",
    });
    //todo: send host also a message that a user has submitted a answer
  });
};
