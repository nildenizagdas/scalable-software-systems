const mongoose = require("mongoose");
const { Schema } = mongoose;

const questionSchema = new Schema({
  question: { type: String, required: true },

  read_time: { type: Number, default: 5 },
  answer_time: { type: Number, default: 15 },
  answers: {
    type: [
      {
        text: { type: String, required: true },
        isCorrect: { type: Boolean, required: true },
      },
    ],
  },
  imageUrl: { type: String },
});
const Question = mongoose.model("Question", questionSchema);
module.exports = Question;
