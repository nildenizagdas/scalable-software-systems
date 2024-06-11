const { Router } = require("express");
const router = Router();
const { authenticateToken } = require("../middleware/authenticate.js");

const {
  createQuiz,
  getQuiz,
  quizzesFromUser,
  getAllQuizzes,
  deleteQuiz,
  editQuestion,
} = require("../controllers/quizController");

router
  .get("/:user_name/quizzes", quizzesFromUser)
  .get("/:user_name/:quiz_id", getQuiz)
  .get("/allQuizzes", getAllQuizzes)
  .delete("/:user_name/:quiz_id", authenticateToken, deleteQuiz)
  .post("/:user_name/createQuiz", authenticateToken, createQuiz)
  .post("/:user_name/editQuestion", authenticateToken, editQuestion);

module.exports = router;
