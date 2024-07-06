const Result = require("../models/Quiz_Result");

const getQuizResult = async (req, res) => {
  const { session_id, question_id } = req.body;
  try {
    if (!mongoose.Types.ObjectId.isValid(question_id)) {
      return res.status(404).send("No such Question exists");
    } else if (!mongoose.Types.ObjectId.isValid(session_id)) {
      return res.status(404).send("No such Session exists");
    }

    const result = await Result.find({
      questionId: question_id,
      sessionId: session_id,
    });

    if (!result) {
      return res.status(404).json({ message: "No such Session found" });
    }

    return res.sttus(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
//need leaderboard

module.exports = {
  getQuizResult,
};
