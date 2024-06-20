const { Router } = require("express");
const router = Router();
const { authenticateToken } = require("../middleware/authenticate");

const {
  createQuiz,
  getQuiz,
  quizzesFromUser,
  getAllQuizzes,
  deleteQuiz,
  editQuestion,
  addQuestion,
} = require("../controllers/quizController");

router
  .get("/:user_id/quizzes", quizzesFromUser)
  .post("/:user_id/createQuiz", authenticateToken, createQuiz)
  .post("/:quiz_id/addQuestion", authenticateToken, addQuestion)
  .get("/:user_id/:quiz_id", getQuiz)
  .get("/allQuizzes", getAllQuizzes)
  .delete("/:user_id/:quiz_id", authenticateToken, deleteQuiz)
  .post("/:question_id/editQuestion", authenticateToken, editQuestion);

module.exports = router;
