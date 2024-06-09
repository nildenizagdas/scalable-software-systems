const mongoose = require("mongoose");

const ResultSchema = new Schema({
  Session: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Session",
  },
  UserAnswers: [
    {
      name: {
        type: String,
        required: true,
      },
      Answers: [
        {
          selectedOptions: [{ type: Number }],
          time: {
            type: Number,
            required: true,
          },
        },
      ],
    },
  ],
});

ResultSchema.index({ quiz: 1, "userAnswers.playerName": 1 }, { unique: true });

const Result = mongoose.model("Result", ResultSchema);
module.exports = Result;
