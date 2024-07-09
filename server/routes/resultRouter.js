const { Router } = require("express");
const router = Router();

const {
  getQuestionResult,
  getLeaderboard,
  getSessionsFromQuiz,
} = require("../controllers/resultController.js");

router
  .get("/quizzes/getQuizResult", getQuestionResult)
  .get("/quizzes/getQuizResult", getLeaderboard)
  .get("/quizzes/getSessionFromQuiz", getSessionsFromQuiz);

module.exports = router;
