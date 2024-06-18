const mongoose = require("mongoose");
const { Schema } = mongoose;

const ResultSchema = new Schema({
  Session: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Session",
    required: true,
  },
  Player: {
    type: String,
    required: true,
  },
  quizId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Quiz",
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
  selectedOptions: [
    {
      type: Boolean,
      required: true,
    },
  ],
  time: {
    type: Number,
    required: true,
  },
});

const Result = mongoose.model("Result", ResultSchema);
module.exports = Result;
