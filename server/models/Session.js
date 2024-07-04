const mongoose = require("mongoose");
const crypto = require("crypto");
const { type } = require("os");

function generatePIN() {
  const pinLength = 6;
  const min = Math.pow(10, pinLength - 1); // Minimum value (100000)
  const max = Math.pow(10, pinLength) - 1; // Maximum value (999999)
  return crypto.randomInt(min, max + 1);
}

const SessionSchema = new mongoose.Schema({
  Host: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  questionIndex: {
    type: Number,
    default: 0,
  },

  Quiz: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Quiz",
    required: true,
  },
  startTime: {
    type: Date,
    default: Date.now,
  },
  changed: {
    type: Boolean,
    default: false,
  },
  endTime: {
    type: Date,
  },
  pin: {
    type: Number,
    default: generatePIN(),
    unique: true,
  },
  AnswerTime: {
    type: Date,
    default: Date.now(),
  },
  Players: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Player",
    },
  ],
});
SessionSchema.pre("save", function (next) {
  if (!this.pin) {
    this.pin = generateRandomPin();
  }
  next();
});

const Session = mongoose.model("Session", SessionSchema);
module.exports = Session;
