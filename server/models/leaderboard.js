const mongoose = require("mongoose");
const { Schema } = mongoose; // Ensure Schema is imported correctly

const leaderboardSchema = new Schema({
  sessionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Session",
    required: true,
  },
  quiz: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Quiz",
    required: true,
  },
  host: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  been_played: {
    type: Date,
    default: Date.now,
  },

  ranks: [
    {
      nickname: { type: String, required: true },
      score: { type: Number, required: true },
    },
  ],
});

const Leaderboard = mongoose.model("Leaderboard", leaderboardSchema);
module.exports = Leaderboard;
