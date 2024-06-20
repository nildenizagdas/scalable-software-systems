const mongoose = require("mongoose");
const { Schema } = mongoose;

const quizSchema = new Schema({
  title: { type: String, required: true },
  privat: { type: Boolean, default: true },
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
