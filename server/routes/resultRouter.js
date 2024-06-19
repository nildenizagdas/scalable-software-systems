const { Router } = require("express");
const router = Router();

const { getQuizResult } = require("../controllers/resultController.js");

router.get("/quizzes/getQuizResult", getQuizResult);

module.exports = router;
