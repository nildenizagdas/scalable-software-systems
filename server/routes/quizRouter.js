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
  addQuestion
} = require("../controllers/quizController");

router
  .get("/users/:user_id/quizzes", quizzesFromUser)
  .post("/users/:user_id/createQuiz", authenticateToken, createQuiz)
  .post("/quiz/:quiz_id/addQuestion", authenticateToken, addQuestion)
  .get("/users/:user_id/:quiz_id", getQuiz)
  .get("/allQuizzes", getAllQuizzes)
  .delete("/users/:user_id/:quiz_id", authenticateToken, deleteQuiz)
  .post(
    "/:question_id/editQuestion", authenticateToken,
    editQuestion,
  );

module.exports = router;