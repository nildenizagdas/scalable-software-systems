const Quiz = require("../models/Quiz");
const User = require("../models/User");

const createQuiz = async (req, res) => {
  try {
    const { title, description, Questionlist, user_id } = req.body;
    const { user_name } = req.params;

    const quiz = new Quiz({
      title,
      description,
      Questionlist,
      user_id,
      user_name,
    });

    // Save the new quiz to the database
    const newQuiz = await quiz.save();

    // Find the user and update their quizzes array

    // Send response
    res.status(201).json(newQuiz);
  } catch (error) {
    res.status(400).json({ message: error.message });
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
  const { userId } = req.params;
  try {
    const user = await User.findById(userId);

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
  const { quiz_id, user_name } = req.params;

  try {
    const user = await User.findOne({ username: user_name });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const quiz = await Quiz.findByIdAndDelete(quiz_id);

    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    user.quizzes.pull(quiz._id); // Use pull to remove the ID from the array
    await user.save(); // Save the updated user document

    res.json({ message: "Quiz was deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const editQuiz = async (req, res) => {
  const { quiz_id } = req.params;
  try {
    const quiz = await Quiz.findByIdAndUpdate(quiz_id, req.body, {
      new: true,
    });

    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    return res.json({ message: "Quiz was edited" });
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
  editQuiz,
};
