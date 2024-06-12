const mongoose = require("mongoose");
const { Schema } = mongoose;

const questionSchema = new Schema({
  question_text: { type: String, required: true },
  read_time: { type: Number, default: 30 },
  answer_time: { type: Number, default: 30 },
  answer_text: [{ type: String, required: true }],
  correct_answers: [{ type: Boolean, required: true }],
});
const Question = mongoose.model("Question", questionSchema);
module.exports = Question;
