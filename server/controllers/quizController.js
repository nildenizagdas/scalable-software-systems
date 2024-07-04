const mongoose = require("mongoose");
const Quiz = require("../models/Quiz");
const Question = require("../models/Question");
const User = require("../models/User");
const Result = require("../models/Quiz_Result");

const addQuestion = async (quiz, body) => {
  const question = new Question({
    question: body.question,
    read_time: body.read_time,
    answer_time: body.answer_time,
    answers: body.answers,
  });

  await question.save();
  quiz.questions.push(question._id);
  await quiz.save();
  return quiz;
};

const createQuiz = async (req, res) => {
  const { title, description, questions, _id } = req.body;
  const { user_id } = req.user;

  if (!mongoose.Types.ObjectId.isValid(user_id)) {
    return res.status(404).json({ message: "No such user exists" });
  }

  try {
    const foundUser = await User.findById(user_id);
    if (!foundUser) {
      return res.status(404).json({ message: "User not found" });
    }
    const creator_name = foundUser.username;

    let quiz;
    if (_id) {
      quiz = await Quiz.findById(_id);
      if (!quiz) {
        return res.status(404).json({ message: "No Quiz found with that ID" });
      } else if (quiz.played) {
        return res
          .status(403)
          .json({ message: "Quiz was already played, can't be edited" });
      }
      //i dont wanna do that
      await Question.deleteMany({
        _id: { $in: quiz.questions },
      });
      // Empty the question array
      quiz.questions = [];
      quiz.title = title;
      quiz.description = description;
    } else {
      quiz = new Quiz({
        title,
        description,
        creator_name,
        creator: user_id,
        questions: [],
      });
    }

    for (let question of questions) {
      console.log("the question is:", question);
      quiz = await addQuestion(quiz, question); // Ensure we await adding each question
    }

    const newQuiz = await quiz.save();
    return res.status(201).json(newQuiz);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// const editQuestion = async (req, res) => {
//   const { question_id } = req.params;

//   try {
//     if (!mongoose.Types.ObjectId.isValid(question_id)) {
//       return res.status(404).send("No such Quiz exists");
//     }

//     const question = await Question.findByIdAndUpdate(question_id, req.body, {
//       new: true,
//     });

//     if (!question) {
//       return res.status(404).json({ message: "Question not found" });
//     }

//     return res.json({ message: "Question was edited" });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// const addQuestion = async (req, res) => {
//   const {
//     question_text,
//     read_time,
//     answer_time,
//     answer_text,
//     correct_answers,
//   } = req.body;
//   const { quiz_id } = req.params;

//   try {
//     if (!mongoose.Types.ObjectId.isValid(quiz_id)) {
//       return res.status(404).send("No such Quiz exists");
//     }

//     const quiz = await Quiz.findById(quiz_id);

//     if (!quiz) {
//       return res.status(404).json({ message: "No Quiz found" });
//     }

//     const question = new Question({
//       question_text,
//       read_time,
//       answer_time,
//       answer_text,
//       correct_answers,
//     });

//     const newQuestion = await question.save();

//     quiz.questions.push(newQuestion._id);
//     const newQuiz = await quiz.save();
//     return res.status(201).json({ newQuiz, newQuestion });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

const getQuiz = async (req, res) => {
  const { quiz_id } = req.params;
  try {
    if (!mongoose.Types.ObjectId.isValid(quiz_id)) {
      return res.status(404).send("No such Quiz exists");
    }

    const quiz = await Quiz.findById(quiz_id).populate("questions");
    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }
    return res.status(200).json(quiz);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const quizzesFromUser = async (req, res) => {
  const { user_id } = req.user;

  try {
    if (!mongoose.Types.ObjectId.isValid(user_id)) {
      return res.status(404).send("No such User exists");
    }

    const user = await User.findById(user_id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const quizzes = await Quiz.find({ creator: user });

    return res.status(200).json(quizzes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const publishedQuizzesFromUser = async (req, res) => {
  const { user_id } = req.body;
  try {
    if (!mongoose.Types.ObjectId.isValid(user_id)) {
      return res.status(404).send("No such User exists");
    }
    const user = await User.findById(user_id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const quizzes = await Quiz.find({ creator: user, published: true });
    return res.status(200).json(quizzes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllQuizzes = async (_req, res) => {
  try {
    const quizes = await Quiz.find();
    return res.status(200).send(quizes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteQuiz = async (req, res) => {
  const { quiz_id } = req.params;
  const { user_id } = req.user;

  try {
    if (!mongoose.Types.ObjectId.isValid(quiz_id)) {
      return res.status(404).send("No such Quiz exists");
    }

    const quiz = await Quiz.findById(quiz_id);

    // check for right user
    if (quiz.creator.toString() !== user_id) {
      return res.status(403).send("No permission to perform this action");
    }

    await Result.deleteMany({ quizId: quiz_id });

    await Question.deleteMany({
      _id: { $in: quiz.questions },
    });

    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    const deleteQuiz = await Quiz.findByIdAndDelete(quiz_id);

    if (!deleteQuiz) {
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
  publishedQuizzesFromUser,
  getAllQuizzes,
  deleteQuiz,
  // editQuestion,
  addQuestion,
};
