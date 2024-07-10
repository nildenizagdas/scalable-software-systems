const Result = require("../models/Quiz_Result");
const Leaderboard = require("../models/leaderboard");
const Quiz = require("../models/Quiz");
const Question = require("../models/Question");

const getLeaderboard = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const leaderboard = await Leaderboard.findOne({sessionId: sessionId});
    return res.status(200).json(leaderboard);
  } catch (error) {
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

const getSessionsFromQuiz = async (req, res) => {
  try {
    const { quizId } = req.params;
    const { userId } = req.user;

    const leaderboards = await Leaderboard.find(
      { host: userId, quiz: quizId },
      "sessionId been_played host" // Only select the sessionId and been_played fields
    );

    return res.status(200).json(leaderboards);
  } catch (error) {
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

const getQuestionResult = async (req, res) => {
  const { sessionId, quizId, questionIndex } = req.params;
  try {
    
    /*if (!mongoose.Types.ObjectId.isValid(quizId)) {
      return res.status(404).send("No such Question exists");
    } else if (!mongoose.Types.ObjectId.isValid(sessionId)) {
      return res.status(404).send("No such Session exists");
    }*/
    const quiz = await Quiz.findById(quizId);
    const question = await Question.findById(quiz.questions[questionIndex]);
    const leaderboard = await Leaderboard.findOne({sessionId: sessionId});
    
    const results = await Result.find({
      questionId: question._id,
      sessionId: sessionId,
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
      questionTitle: question.question,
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
  getSessionsFromQuiz,
};
