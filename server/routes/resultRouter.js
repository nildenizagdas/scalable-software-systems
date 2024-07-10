const { Router } = require("express");
const router = Router();
const { authenticateToken } = require("../middleware/authenticate");

const {
  getQuestionResult,
  getLeaderboard,
  getSessionsFromQuiz,
} = require("../controllers/resultController.js");

router
  .get("/quizzes/getQuestionResult/:quizId/:sessionId/:questionIndex", getQuestionResult)
  .get("/quizzes/getLeaderboard/:sessionId", getLeaderboard)
  .get("/quizzes/getSessionFromQuiz/:quizId", authenticateToken, getSessionsFromQuiz);

module.exports = router;
