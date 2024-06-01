const { Router } = require('express')
const router = Router()
const { authenticateToken } = require('../middleware/authenticate.js')
const { createQuiz, getQuiz, quizzesFromUser, getAllQuizes, deleteQuiz } = require('../controllers/quizController')

router.get("/:user_name/quizzes", quizzesFromUser)  // This should come before any routes accepting `:quiz_id`
router.get("/:user_name/:quiz_id", getQuiz)
router.delete("/:user_name/:quiz_id", deleteQuiz)
router.post("/:user_name/createQuiz", createQuiz)
router.get("/allQuizzes", getAllQuizes)

module.exports = router

