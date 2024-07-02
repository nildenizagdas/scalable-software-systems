const Session = require("../models/Session");
const Player = require("../models/Player");
const Result = require("../models/Quiz_Result");
module.exports = (socket) => {
  socket.on("showResult", async (data) => {
    // incre
    const { sessionId } = data;
    try {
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
      const question_index = session.questionIndex;
      const question = quiz.questions[question_index];
      const correct_answers = question.correct_answers;
      const answer_num = question.answer_text.length;

      // a array that represents how often the i question was selected by players
      const anwers = new Array(answer_num).fill(0);
      session.questionIndex = question_index + 1;

      let leaderboard = await Promise.all(
        session.Players.map(async (playerId) => {
          const player = await Player.findById(playerId);
          return {
            nickname: player.nickname,
            score: player.score,
          };
        })
      );
      leaderboard.sort((a, b) => b.score - a.score);

      await session.save();

      for (const player_id of session.Players) {
        correct = false;

        const result = await Result.findOne({
          Player: player_id,
          questionId: question._id,
        });
        const player = await Player.findById(player_id);

        if (!result) {
          result = new Result({
            Player: token,
            score: 0,
            sessionId: sessionId,
            time: question.answer_time,
          });
          await result.save();
        } else {
          anwers[result.selectedAnswer] += 1;
        }
        if (result.score > 0) {
          correct = true;
        }
        const rank = leaderboard.findIndex((p) => p.score === player.score) + 1;
        //add the current position of the player
        io.to(player.socketId).emit("Result", {
          message: "Your result",
          score: result.score,
          total_score: player.score,
          correct,
          rank,
        });
      }

      io.to(`${sessionId}-host`).emit("Result", {
        message: "Result for the question",
        rank,
        correct_answers,
        anwers,
      });
    } catch (error) {
      console.error("Error sending answers:", error);
      socket.emit("error", {
        message: "An error occurred while sending the answers",
      });
    }
  });
};
