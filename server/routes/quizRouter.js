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
} = require("../controllers/quizController");

router
  .get("/:user_name/quizzes", authenticateToken, quizzesFromUser)
  .get("/:user_name/publicQuizzes", publishedQuizzesFromUser) // TODO: view published quizzesFromUser
  .post("/:user_name/createQuiz", authenticateToken, createQuiz)
  .post("/:quizId/addQuestion", authenticateToken, addQuestion)
  .get("/:userId/:quizId", getQuiz)
  .get("/allQuizzes", getAllQuizzes) // TODO: only of public quizzes
  .delete("/:user_name/:quizId", authenticateToken, deleteQuiz)
  // TODO: editQuiz
  .post("/:user_name/:questionId/edit", authenticateToken, createQuiz);

module.exports = router;
