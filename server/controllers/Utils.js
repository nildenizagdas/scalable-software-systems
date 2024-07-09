const Question = require("../models/Question");
const Player = require("../models/Player");
const Result = require("../models/Quiz_Result");
const OpenAI = require("openai");
require("dotenv").config({ path: "../.env" }); // Adjust this path based on the actual location

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// https://stackoverflow.com/questions/19605150/regex-for-password-must-contain-at-least-eight-characters-at-least-one-number-a
const PasswordRegx =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,32}$/;

function isValidPassword(password) {
  return PasswordRegx.test(password);
}

function passwordErrors(password) {
  const errors = [];
  if (!/(?=.*[a-z])/.test(password)) {
    errors.push("Password must contain at least one lowercase letter");
  }
  if (!/(?=.*[A-Z])/.test(password)) {
    errors.push("Password must contain at least one uppercase letter");
  }
  if (!/(?=.*\d)/.test(password)) {
    errors.push("Password must contain at least one number");
  }
  if (!/(?=.*[@$!%*?&])/.test(password)) {
    errors.push("Password must contain at least one special character");
  }
  if (password.length < 8 || password.length > 32) {
    errors.push("Password must be between 8 and 32 characters long");
  }

  return errors;
}

const calculateScore = async (questionId, answers_number, time) => {
  try {
    const question = await Question.findById(questionId);

    if (!question) {
      throw new Error("Question is not defined");
    }
    const Correct = question.answers[answers_number].isCorrect;
    if (!Correct) {
      return 0;
    }
    const timeWeight = 0.5;
    const points = Math.floor(
      (1 - timeWeight) * 1000 +
        ((timeWeight * (question.answer_time - time)) / question.answer_time) *
          1000,
    );
    return Math.max(0, points);
  } catch (error) {
    console.log(error);
  }
};

const isOpenAIKeyValid = async () => {
  try {
    const response = await openai.listModels();
    console.log("OpenAI API key is valid.");
    return true;
  } catch (error) {
    console.error("Error validating OpenAI API key:", error.message);
    return false;
  }
};

// //returns Result for a questio that is being displaced by the host
// const getResult = async (session, question) => {
//   const time = question.time;
// };

module.exports = {
  isValidPassword,
  passwordErrors,
  calculateScore,
  isOpenAIKeyValid,
};
