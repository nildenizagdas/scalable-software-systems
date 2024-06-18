const mongoose = require("mongoose");
const SessionSchema = new mongoose.Schema({
  Host: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  hostSocket: {
    type: String, // Changed from Number to String
    required: true,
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
  endTime: {
    type: Date,
  },
  pin: {
    type: Number,
    default: generateRandomPin,
  },
  playerSockets: [
    {
      type: String, // Changed from Number to String
      required: true,
    },
  ],
  Players: [
    {
      //players can be added later just give a empty array as default
      type: String,
      required: true,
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
