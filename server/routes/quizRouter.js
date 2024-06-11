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
  .get("/users/:userId/quizzes", quizzesFromUser)
  .get("/users/:userId/:quiz_id", getQuiz)
  .get("/allQuizzes", getAllQuizzes)
  .delete("/:userId/:quiz_id", authenticateToken, deleteQuiz)
  //.post("/users/:userId/createQuiz", authenticateToken, createQuiz)
  .post("/users/:userId/createQuiz", createQuiz)
  //.post("/:userId/:quiz_id/editQuestion", authenticateToken, editQuestion)
  .post("/users/:userId/quizzes/:quizId/questions/:questionId", editQuestion);

module.exports = router;
