const mongoose = require("mongoose");
const Session = require("./Session");
const { Schema } = mongoose;

const ResultSchema = new Schema({
  Player: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Player",
    required: true,
  },
  quizId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Quiz",
    required: true,
  },
  sessionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: Session,
    required: true,
  },
  questionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Question",
    required: true,
  },
  score: {
    type: Number,
    required: true,
  },
  selectedAnswer: {
    type: Number,
  },
  time: {
    type: Number,
    required: true,
  },
});

const Result = mongoose.model("Result", ResultSchema);
module.exports = Result;
