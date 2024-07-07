const { Router } = require("express");
const router = Router();

const {
  getQuestionResult,
  getLeaderboard,
} = require("../controllers/resultController.js");

router.get("/quizzes/getQuizResult", getQuestionResult);
router.get("/quizzes/getQuizResult", getLeaderboard);
module.exports = router;
