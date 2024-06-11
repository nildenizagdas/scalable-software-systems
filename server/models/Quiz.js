const mongoose = require("mongoose");
const { Schema } = mongoose;

const questionSchema = new Schema({
  title: { type: String, required: true },
  read_time: { type: Number, default: 30 },
  answer_time: { type: Number, default: 30 },
  question: { type: String, required: true },
  answers: [
    {
      text: { type: String, required: true },
      isCorrect: { type: Boolean, required: true },
    },
  ],
});
const Question = mongoose.model("Question", questionSchema);
module.exports = Question;

const quizSchema = new Schema({
  title: { type: String, required: true },
  creator_name: { type: String, required: true },
  creator: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  result: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Result",
  },
  description: { type: String, required: true },
  questions: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Question",
    },
  ],
});

const Quiz = mongoose.model("Quiz", quizSchema);
module.exports = Quiz;
