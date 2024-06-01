const express = require("express");
const router = express.Router();

const {
  createQuiz,getQuiz,QuizzesfromUser,getallQuizes,deleteQuiz
} = require("../controllers/quiz");