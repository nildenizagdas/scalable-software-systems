const Result = require("../models/Quiz_Result");
const Question = require("../models/Question");
const Session = require("../models/Session");
const Quiz = require("../models/Quiz");
const Player = require("../models/Player");

let questionTimestamps = {};
function isNicknameUnique(session, nickname) {
  const nicknameTaken = session.Players.some(
    (player) => player.nickname === nickname
  );
  return !nicknameTaken; // Returns true if the nickname is unique within the session
}

module.exports = (io) => {
  io.on("connection", (socket) => {
    console.log("New client connected");
    socket.on("disconnect", () => {});

    socket.on("reconnectPlayer", async (data) => {
      const { token } = data;
      try {
        const player = await Player.findById(token);
        if (player) {
          player.socketId = socket.id;
          player.isConnected = true;
          await player.save();
          socket.join(`${player.sessionId}-host`);
          socket.emit("reconnected", { message: "Reconnected successfully" });
        } else {
          socket.emit("error", { message: "Player not found" });
        }
      } catch (error) {
        console.error("Reconnection error:", error);
        socket.emit("error", { message: "Error handling reconnection" });
      }
    });
    socket.on("disconnect", async () => {
      try {
        const player = await Player.findOne({ socketId: socket.id });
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
      const { sessionId, nickname, pin } = data;
      try {
        const session = await Session.findById(sessionId);

        if (!session) {
          socket.emit("error", { message: "Session not found" });
          return;
        }
        if (isNicknameUnique(session, nickname)) {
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

        socket.join(`${sessionId}-Player`);
        socket.to(session.hostSocket).emit("newPlayer", { nickname });

        socket.emit("joinedSession", {
          message: `A player joined`,
          token: player._id,
          sessionId: session._id,
        });
        console.log(`Client joined session: ${sessionId} as ${role}`);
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
        const session = new Session({
          Host: user_id,
          Quiz: quiz_id,
          hostSocket: socket.id,
          Players: [],
          playerSocket: [],
        });
        await session.save();

        const sessionId = session._id;
        socket.join(`${sessionId}-Host`);

        io.emit("gameStarted", { message: "Game has started!", sessionId });
      } catch (error) {
        console.error("Error starting game:", error);
        socket.emit("error", {
          message: "An error occurred while starting the game",
        });
      }
    });

    // only for user
    socket.on("sendQuestion", async (data) => {
      const { sessionId, index } = data;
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

        if (index < 0 || index >= quiz.questions.length) {
          socket.emit("error", { message: "Invalid question index" });
          return;
        }

        const question = quiz.questions[index];
        const question_text = question.question;
        const read_time = question.read_time;

        io.to(socket.id).emit("newQuestion", {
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
    socket.on("showAnswerOptions", async (data) => {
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
        if (socket.id !== session.hostSocket) {
          socket.emit("error", { message: "u are not the host" });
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
    socket.on("submit answer", async (data) => {
      const { sessionId, index, answer } = data;
    });
  });
};
