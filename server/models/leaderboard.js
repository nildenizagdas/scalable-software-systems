const leaderboardSchema = new Schema({
  sessionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: Session,
    required: true,
  },
  ranks: [
    {
      name: { type: String, required: true },
      score: { type: Number, required: true },
    },
  ],
});
const leaderboard = mongoose.model("leaderboard", leaderboardSchemaSchema);
module.exports = leaderboard;
