const Result = require("../models/Quiz_Result");
const Leaderboard = require("../models/leaderboard");
const Quiz = require("../models/Quiz");
const Question = require("../models/Question");
const getLeaderboard = async (req, res) => {
  const { sessionId } = req.body;
  const leaderboard = await Leaderboard.findById(sessionId);
  if (!leaderboard) {
    res.status(404).send("No such Session exists");
  }
  return res.status(200).json(leaderboard);
};

const getQuestionResult = async (req, res) => {
  const { session_id, quizid, questionIndex } = req.body;
  try {
    if (!mongoose.Types.ObjectId.isValid(quizid)) {
      return res.status(404).send("No such Question exists");
    } else if (!mongoose.Types.ObjectId.isValid(session_id)) {
      return res.status(404).send("No such Session exists");
    }
    const quiz = await Quiz.findById(quizid);
    const question = await Question.findById(quiz.questions[questionIndex]);
    const leaderboard = await Leaderboard.findById(session_id);
    const results = await Result.find({
      questionId: question._id,
      sessionId: session_id,
    }).populate("Player", "nickname"); // Populate the Player field with the name

    if (!results.length) {
      return res.status(404).json({ message: "No such Session found" });
    }

    const formattedResults = results.map((result) => ({
      playerName: result.Player.nickname,
      score: result.score,
      time: result.time,
      selectedAnswer: result.selectedAnswer,
    }));

    const response = {
      results: formattedResults,
      questionTitle: question.title,
      questionAnswer: question.answers,
      date: leaderboard.been_played,
    };

    return res.status(200).json(response);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
//need leaderboard

module.exports = {
  getQuestionResult,
  getLeaderboard,
};
