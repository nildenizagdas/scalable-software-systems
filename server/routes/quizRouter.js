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
  .post("/:quiz_id/addQuestion", authenticateToken, addQuestion)
  .get("/:user_id/:quiz_id", getQuiz)
  .get("/allQuizzes", getAllQuizzes) // TODO: only of public quizzes
  .delete("/:user_name/:quiz_id", authenticateToken, deleteQuiz)
  // TODO: editQuiz
  .post("/:user_name/:question_id/edit", authenticateToken, createQuiz);

module.exports = router;
