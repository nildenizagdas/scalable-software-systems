const { Router } = require("express");
const router = Router();
const { authenticateToken } = require("../middleware/authenticate");

const {
  createQuiz,
  getQuiz,
  quizzesFromUser,
  publishedQuizzesFromUser,
  getAllQuizzes,
  deleteQuiz,
  //editQuestion,
  addQuestion,
  aiQuiz,
} = require("../controllers/quizController");

router
  .get("/:user_name/quizzes", authenticateToken, quizzesFromUser)
  .get("/:user_name/publicQuizzes", publishedQuizzesFromUser)
  .post("/:user_name/createQuiz", authenticateToken, createQuiz)
  .post("/:quizId/addQuestion", authenticateToken, addQuestion)
  .get("/:userId/:quizId", getQuiz)
  .get("/allQuizzes", getAllQuizzes)
  .delete("/:user_name/:quizId", authenticateToken, deleteQuiz)
  .post("/:user_name/:questionId/edit", authenticateToken, createQuiz)
  .post("/:user_name/genaiQuiz", authenticateToken, aiQuiz)

module.exports = router;
