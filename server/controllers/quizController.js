const Quiz = require("../models/Quiz");
const User = require("../models/User");

const createQuiz = async (req, res) => {
  try {
    const { title, description, creator, Questionlist } = req.body;

    const quiz = new Quiz({
      title,
      description,
      creator,
      Questionlist
    });

    // checking if creator and req.params.user_name are the same -> if not then someone is trying to mess with us
    if (creator != req.params.user_name) {
      return res.status(400).json({ message: 'The creator of the quiz and the submitting user are not the same' });
    }

    // Save the new quiz to the database
    const newQuiz = await quiz.save();

    // Find the user and update their quizzes array
    const user = await User.findOne({ username: req.params.user_name });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    user.quizzes.push(newQuiz._id);
    await user.save();

    // Send response
    return res.status(201).json(newQuiz);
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
    return res.status(200).json(quiz);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const quizzesFromUser = async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.user_name }).populate('quizzes');
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.status(200).json(user.quizzes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllQuizzes = async (req, res) => {
  try {
    const quizes = await Quiz.find()
    return res.status(200).send(quizes)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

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

    return res.json({ message: "Quiz was deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

const editQuiz = async (req, res) => {
  const { quiz_id, user_name, title, description, questionlist } = req.params;

  try {
    const user = await User.findOne({ username: user_name });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const update = {
      title: title,
      description: description,
      Questionlist: questionlist,
    };

    const quiz = await Quiz.findByIdAndUpdate(quiz_id, update, {
      new: true
    });

    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    return res.json({ message: "Quiz was edited" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

module.exports = {
  createQuiz,
  getQuiz,
  quizzesFromUser,
  getAllQuizzes,
  deleteQuiz,
  editQuiz
};
