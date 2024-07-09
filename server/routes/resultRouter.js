const { Router } = require("express");
const router = Router();

const {
  getQuestionResult,
  getLeaderboard,
  getSessionsFromQuiz,
} = require("../controllers/resultController.js");

router.get("/quizzes/getQuizResult", getQuestionResult);
router.get("/quizzes/getQuizResult", getLeaderboard);
router.get("/quizzes/getSessionFromQuiz", getSessionsFromQuiz);
module.exports = router;
