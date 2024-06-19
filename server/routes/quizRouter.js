const {Router} = require("express");
const router = Router();
const {authenticateToken} = require("../middleware/authenticate.js");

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
  .get("/:user_id/quizzes", quizzesFromUser)
  .post("/:user_id/createQuiz", createQuiz)
  .post("/:quiz_id/addQuestion", addQuestion)
  .get("/:user_id/:quiz_id", getQuiz)
  .get("/allQuizzes", getAllQuizzes)
  .delete("/:user_id/:quiz_id", deleteQuiz)
  .post(
    "/:question_id/editQuestion",
    editQuestion,
  );

module.exports = router;