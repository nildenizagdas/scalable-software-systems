const mongoose = require("mongoose");
const { Schema } = mongoose;

const questionSchema = new Schema({
  title:{ type: String, required: true},
  read_time: { type: Number, default: 30 },
  answer_time: { type: Number, default: 30 },
      question: { type: String, required: true },
      answers: {
        answers: [
          {
            text: { type: String, required: true },
          },
        ],
        correct: [{ type: Boolean, required: true }],

}
  )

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
  Questionlist: [
    {
      
      },
    },
  ],
});

const Quiz = mongoose.model("Quiz", quizSchema);
module.exports = Quiz;
