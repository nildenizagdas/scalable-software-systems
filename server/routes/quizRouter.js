const { Router } = require('express')
const router = Router()
const { authenticateToken } = require('../middleware/authenticate.js')

const { 
  createQuiz,
  getQuiz,
  quizzesFromUser,
  getAllQuizzes,
  deleteQuiz
} = require('../controllers/quizController')

router
  .get("/:user_name/quizzes", authenticateToken, quizzesFromUser)
  .get("/:user_name/:quiz_id", authenticateToken, getQuiz)
  .get("/allQuizzes", authenticateToken, getAllQuizzes)
  .delete("/:user_name/:quiz_id", authenticateToken, deleteQuiz)
  .post("/:user_name/createQuiz", authenticateToken, createQuiz)

module.exports = router
