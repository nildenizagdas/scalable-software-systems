const Question = require("../models/Question");
const Player = require("../models/Player");
const Result = require("../models/Quiz_Result");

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

const calculateScore = async (question_id, answers_number, time) => {
  try {
    const question = await Question.findById(question_id);
    if (!question) {
      return res.status(404).json({ message: "No such Question exists" });
    }
    isCorrect = question.correct_answers.includes(answers_number);
    if (!isCorrect) {
      return 0;
    }
    let points = ((question.answer_time - time) / question.answer_time) * 1000;
    return Math.max(0, points);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// //returns Result for a questio that is being displaced by the host
// const getResult = async (session, question) => {
//   const time = question.time;
// };

const crypto = require('crypto');

function generatePIN() {
    const pinLength = 6;
    const min = Math.pow(10, pinLength - 1); // Minimum value (100000)
    const max = Math.pow(10, pinLength) - 1; // Maximum value (999999)
    return crypto.randomInt(min, max + 1);
}

module.exports = { isValidPassword, passwordErrors, calculateScore, generatePIN };
