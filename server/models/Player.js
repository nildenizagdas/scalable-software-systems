const mongoose = require("mongoose");

const PlayerSchema = new mongoose.Schema({
  nickname: {
    type: String,
    required: true,
  },
  socketId: {
    type: String,
    required: true,
  },
  sessionId: {
    // Store sessionId to easily associate player with session
    type: mongoose.Schema.Types.ObjectId,
    ref: "Session",
    required: true,
  },
  isConnected: {
    type: Boolean,
    required: true,
    default: true,
  },
  score: {
    type: Number,
    default: 0,
  },
});

const Player = mongoose.model("Player", PlayerSchema);
module.exports = Player;
