const Quiz = require("../models/Quiz");
const Question = require("../models/Question");
const User = require("../models/User");

const createQuiz = async (req, res) => {
  try {
    const { title, description } = req.body;
    const { user_id } = req.params;

    const foundUser = await User.findById(user_id);

    if (!foundUser) {
      return res.status(404).json({ message: "User not found" });
    }
    const creator_name = foundUser.username;

    const quiz = new Quiz({
      title,
      description,
      creator_name,
      creator: user_id,
    });

    const newQuiz = await quiz.save();

    return res.status(201).json(newQuiz);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const editQuestion = async (req, res) => {
  const { question_id } = req.params;

  try {
    const question = await Question.findByIdAndUpdate(question_id, req.body, {
      new: true,
    });

    if (!question) {
      return res.status(404).json({ message: "Question not found" });
    }

    return res.json({ message: "Question was edited" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addQuestion = async (req, res) => {
  const {
    question_text,
    read_time,
    answer_time,
    answer_text,
    correct_answers,
  } = req.body;
  const { quiz_id } = req.params;

  try {
    const quiz = await Quiz.findById(quiz_id);

    if (!quiz) {
      return res.status(404).json({ message: "stupid idiot" });
    }

    const question = new Question({
      question_text,
      read_time,
      answer_time,
      answer_text,
      correct_answers,
    });

    const newQuestion = await question.save();

    quiz.questions.push(newQuestion._id);
    const newQuiz = await quiz.save();
    return res.status(201).json({ newQuiz, newQuestion });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getQuiz = async (req, res) => {
  const { quiz_id } = req.params;
  try {
    const quiz = await Quiz.findById(quiz_id);
    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }
    res.status(200).json(quiz);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const quizzesFromUser = async (req, res) => {
  const { user_id } = req.params;
  try {
    const user = await User.findById(user_id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const quizzes = await Quiz.find({ creator: user });

    res.status(200).json(quizzes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllQuizzes = async (req, res) => {
  try {
    const quizes = await Quiz.find();
    res.status(200).send(quizes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteQuiz = async (req, res) => {
  const { quiz_id } = req.params;

  try {
    const quiz = await Quiz.findByIdAndDelete(quiz_id);

    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    return res.json({ message: "Quiz was deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createQuiz,
  getQuiz,
  quizzesFromUser,
  getAllQuizzes,
  deleteQuiz,
  editQuestion,
  addQuestion,
};
