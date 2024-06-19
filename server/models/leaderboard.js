// maybe completly useless

const mongoose = require("mongoose");
const { Schema } = mongoose;

const leaderboardSchema = new Schema({
  sessionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Session",
    required: true,
  },
  scores: [
    {
      player: {
        type: String,
        unique: true,
        required: true,
      },
      score: {
        type: Number,
        required: true,
      },
    },
  ],
});

const Leaderboard = mongoose.model("Leaderboard", leaderboardSchema);
module.exports = Leaderboard;
