const Result = require("../models/Quiz_Result");
const Question = require("../models/Question");
const Session = require("../models/Session");
const Quiz = require("../models/Quiz");
const Player = require("../models/Player");
const User = require("../models/User");
const { calculateScore} = require("../controllers/Utils");
let questionTimestamps = {};

function isNicknameUnique(session, nickname) {
  const nicknameTaken = session.Players.some(
    (player) => player.nickname === nickname,
  );
  return !nicknameTaken; // Returns true if the nickname is unique within the session
}

module.exports = (io) => {
  io.on("connection", (socket) => {
    console.log("New client connected");

    socket.on("reconnectPlayer", async (data) => {
      const { token } = data;
      try {
        const host = await User.findById(token);
        if (host) {
          host.hostSocket = socket.id;
          host.isConnected = true;
          await host.save();
          socket.join(`${socket.id}-host`);
          socket.emit("reconnected", { message: "Reconnected successfully" });
          return;
        }
        const player = await Player.findById(token);
        if (player) {
          player.socketId = socket.id;
          player.isConnected = true;
          await player.save();
          socket.join(`${player.sessionId}-player`);
          socket.emit("reconnected", { message: "Reconnected successfully" });
        } else {
          socket.emit("error", { message: "Player not found" });
        }
      } catch (error) {
        console.error("Reconnection error:", error);
        socket.emit("error", { message: "Error handling reconnection" });
      }
    });
    socket.on("disconnect", async (data) => {
      const { token } = data;
      try {
        const host = await User.findById(token);
        if (host) {
          host.isConnected = false;
          await host.save();
          console.log(`Host ${host.username} disconnected`);
        }
        const player = await Player.findById({ token });
        if (player) {
          player.isConnected = false;
          await player.save();
          console.log(`Player ${player.nickname} disconnected`);
        }
      } catch (error) {
        console.error("Error handling disconnect:", error);
      }
    });

    socket.on("joinSession", async (data) => {
      const { nickname, pin } = data;
      try {
        const session = await Session.findOne({ pin: pin }).exec();

        if (!session) {
          socket.emit("error", { message: "Session not found" });
          return;
        }
        if (!isNicknameUnique(session, nickname)) {
          socket.emit("error", { message: "use a different us ername" });
          return;
        }

        if (session.pin !== pin) {
          socket.emit("error", { message: "incorrect PIN" });
          return;
        }
        const player = new Player({
          nickname: nickname,
          socketId: socket.id,
          sessionId: session._id,
        });
        await player.save();

        session.Players.push(player);
        await session.save();

        socket.join(`${sessionId}-player`);
        socket.to(session.hostSocket).emit("newPlayer", { nickname });

        socket.emit("joinedSession", {
          message: `A player joined`,
          token: player._id,
          sessionId: session._id,
        });
        console.log(`Client joined session: ${sessionId}`);
      } catch (error) {
        console.error("Error joining game:", error);
        socket.emit("error", {
          message: "An error occurred while joining the game",
        });
      }
    });

    // Start Game Event
    socket.on("startGame", async (data) => {
      const { user_id, quiz_id } = data;

      try {
        let quiz = Quiz.findById(quiz_id);

        if (!quiz) {
          socket.emit("error", { message: "quiz not found" });
        }

        quiz.played = true;
        quiz.save();

        const session = new Session({
          Host: user_id,
          Quiz: quiz_id,
          Players: [],
          playerSocket: [],
        });
        await session.save();
        const user = await User.findById(user_id);
        if (!user) {
          socket.emit("error", { message: "user not found" });
          return;
        }
        user.isConnected = true;
        user.hostSocket = socket.id;
        await user.save();

        io.emit("gameStarted", {
          message: "Game has started!",
          token: user_id,
          session_id: session._id,
          pin: session.pin,
        });
      } catch (error) {
        console.error("Error starting game:", error);
        socket.emit("error", {
          message: "An error occurred while starting the game",
        });
      }
    });

    // only for user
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
          socket.emit("error", { message: "there are no questions anymore" });
          return;
        }

        const question = quiz.questions[index];
        const question_text = question.question_text;
        const read_time = question.read_time;

        io.to(`${sessionId} - host`).emit("newQuestion", {
          message: "Next Question",
          question_text,
          read_time,
        });
        io.to(`${sessionId}-player`).emit("reading_Time", {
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

    // Show Answers Event
    socket.on("showAnswerOptions", async (data) => {
      const { sessionId } = data;
      try {
        const session = await Session.findById(sessionId);
        const timestamp = Date.now();
        if (!questionTimestamps[sessionId]) {
          questionTimestamps[sessionId] = {};
        }
        questionTimestamps[sessionId] = timestamp;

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
        question_index = session.questionIndex;

        if (question_index >= quiz.questions.length) {
          socket.emit("error", { message: "there are no questions anymore" });
          return;
        }

        const question = quiz.questions[question_index];
        const answer_text = question.answer_text;
        const answer_time = question.answer_time;
        await session.save();

        io.to(`${sessionId}-host`).emit("newAnswers", {
          message: "Answers",
          answer_text,
          answer_time,
        });
        io.to(`${sessionId}-player`).emit("Answer_time", {
          message: "the answer time has started, select a answer",
          answer_time,
          answer_text,
        });
      } catch (error) {
        console.error("Error sending answers:", error);
        socket.emit("error", {
          message: "An error occurred while sending the answers",
        });
      }
    });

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
      //todo send host also a message that a user has submitted a answer
    });
    // Show Answers Event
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
          }),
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
              time: question.answer_time,
            });
            await result.save();
          } else {
            anwers[result.selectedAnswer] += 1;
          }
          if (result.score > 0) {
            correct = true;
          }
          const rank =
            leaderboard.findIndex((p) => p.score === player.score) + 1;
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
  });
};
