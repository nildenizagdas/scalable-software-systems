const Result = require("../models/Quiz_Result");
const Question = require("../models/Question");
const Session = require("../models/Session");
const Quiz = require("../models/Quiz");
const Leaderboard = require("../models/Leaderboard");

let questionTimestamps = {};

module.exports = (io) => {
  io.on("connection", (socket) => {
    console.log("New client connected");

    socket.on("joinSession", async (data) => {
      const { sessionId, player, pin } = data;
      try {
        const session = await Session.findById(sessionId);

        if (!session) {
          socket.emit("error", { message: "Session not found" });
          return;
        }

        if (session.pin !== pin) {
          socket.emit("error", { message: "incorrect PIN" });
          return;
        }

        session.Players.push(player);
        session.playerSockets.push(socket.id);
        session.save();

        socket.join(`${sessionId}-host`);

        socket.emit("joinedSession", {
          message: `Joined session as ${role}`,
          sessionId,
        });
        console.log(`Client joined session: ${sessionId} as ${role}`);
      } catch {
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
        const session = new Session({
          Host: user_id,
          Quiz: quiz_id,
          hostSocket: socket.id,
          Players: [],
          playerSocket: [],
        });
        await session.save();

        const leaderboard = new Leaderboard({
          sessionId: session._id,
          scores: [],
        });
        await leaderboard.save();

        const sessionId = session._id;
        socket.join(`${sessionId}-host`);
        io.emit("gameStarted", { message: "Game has started!", sessionId });
      } catch (error) {
        console.error("Error starting game:", error);
        socket.emit("error", {
          message: "An error occurred while starting the game",
        });
      }
    });

    // Send Question Event
    socket.on("sendQuestion", async (data) => {
      const { sessionId, index } = data;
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

        if (index < 0 || index >= quiz.questions.length) {
          socket.emit("error", { message: "Invalid question index" });
          return;
        }

        const question = quiz.questions[index];
        const question_text = question.question;
        const read_time = question.read_time;

        io.to(sessionId).emit("newQuestion", {
          message: "Next Question",
          question_text,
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
    socket.on("showAnswers", async (data) => {
      const { sessionId, question_index } = data;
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

        if (question_index < 0 || question_index >= quiz.questions.length) {
          socket.emit("error", { message: "Invalid question index" });
          return;
        }

        const question = quiz.questions[question_index];
        const answer_text = question.answer_text;
        const answer_time = question.answer_time;

        io.to(sessionId).emit("newAnswers", {
          message: "Answers",
          answer_text,
          answer_time,
        });
      } catch (error) {
        console.error("Error sending answers:", error);
        socket.emit("error", {
          message: "An error occurred while sending the answers",
        });
      }
    });

    socket.on("sendQuestion", async (data) => {
      const { sessionId, index } = data;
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

        if (index < 0 || index >= quiz.questions.length) {
          socket.emit("error", { message: "Invalid question index" });
          return;
        }

        const question = quiz.questions[index];
        const question_text = question.question;
        const read_time = question.read_time;

        io.to(sessionId).emit("newQuestion", {
          message: "Next Question",
          question_text,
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
    socket.on("showResult", async (data) => {
      const { sessionId, question_index } = data;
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

        if (question_index < 0 || question_index >= quiz.questions.length) {
          socket.emit("error", { message: "Invalid question index" });
          return;
        }

        const question = quiz.questions[question_index];
        const answer_text = question.correct_answers;

        io.to(sessionId).emit("newAnswers", {
          message: "Answers",
          correct_answers,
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
