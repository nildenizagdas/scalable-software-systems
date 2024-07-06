const mongoose = require("mongoose");

const leaderboardSchema = new Schema({
  sessionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: Session,
    required: true,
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
