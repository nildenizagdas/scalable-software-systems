const { Router } = require("express");
const router = Router();
const { authenticateToken } = require("../middleware/authenticate.js");

const { getQuizResult } = require("../controllers/resultController.js");

router.get("/quizzes/getQuizResult", authenticateToken, getQuizResult);

module.exports = router;
