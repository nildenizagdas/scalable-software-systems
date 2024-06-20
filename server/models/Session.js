const mongoose = require("mongoose");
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
    default: generateRandomPin,
    unique: true,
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
