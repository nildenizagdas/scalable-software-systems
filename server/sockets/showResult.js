const Session = require("../models/Session");
const Player = require("../models/Player");
const Result = require("../models/Quiz_Result");
const Quiz = require("../models/Quiz");
const Question = require("../models/Question");
const Leaderboard = require("../models/leaderboard");
module.exports = (socket, playerNamespace) => {
  socket.on("showResult", async (data) => {
    const { sessionId } = data;
    try {
      const session = await Session.findById(sessionId);

      if (!session) {
        socket.emit("error", { message: "Session not found" });
        return;
      }

      const quizId = session.Quiz;
      //console.log("our quizID", quizId);
      const quiz = await Quiz.findById(quizId);
      if (!quiz) {
        socket.emit("error", { message: "Quiz not found" });
        return;
      }
      const question_index = session.questionIndex;
      const questionID = quiz.questions[question_index];
      const question = await Question.findById(questionID);
      const correct_answers = question.answers;
      const answer_num = question.answers.length;

      // a array that represents how often the i question was selected by players
      const answerDistribution = new Array(answer_num).fill(0);
      session.questionIndex = question_index + 1;
      await session.save();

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
      //if there are no questions anymore we save the leaderboard

      index = session.questionIndex;
      console.log("leaderboard created", index, quiz.questions.length);

      if (index >= quiz.questions.length) {
        console.log("hi");
        const newLeaderboard = new Leaderboard({
          sessionId: session._id,
          ranks: leaderboard,
        });
        await newLeaderboard.save();
      }

      for (const player_id of session.Players) {
        correct = false;

        result = await Result.findOne({
          Player: player_id,
          questionId: question._id,
        });
        const player = await Player.findById(player_id);
        const rank = leaderboard.findIndex((p) => p.score === player.score) + 1;

        if (!result) {
          result = new Result({
            Player: player_id,
            quizId: quizId,
            sessionId: sessionId,
            questionId: questionID,
            score: 0,
            time: question.answer_time,
          });
          await result.save();
        } else {
          answerDistribution[result.selectedAnswer] += 1;
        }
        if (result.score > 0) {
          correct = true;
        }
        //add the current position of the player
        playerNamespace.to(player.socketId).emit("Result", {
          message: "Your result",
          score: result.score,
          total_score: player.score,
          correct,
          rank,
          leaderboard,
        });
      }

      socket.emit("Result", {
        message: "Result for the question",
        leaderboard,
        correct_answers,
        answerDistribution,
      });
    } catch (error) {
      console.error("Error sending answers:", error);
      socket.emit("error", {
        message: "An error occurred while sending the answers",
      });
    }
  });
};
