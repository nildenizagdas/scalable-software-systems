const mongoose = require("mongoose");
const Quiz = require("../models/Quiz");
const Question = require("../models/Question");
const User = require("../models/User");
const Result = require("../models/Quiz_Result");
const Session = require("../models/Session");
const OpenAI = require("openai");
require("dotenv").config({ path: "../.env" }); // Adjust this path based on the actual location

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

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
  const { userId } = req.user;

  if (!mongoose.Types.ObjectId.isValid(userId)) {
    return res.status(404).json({ message: "No such user exists" });
  }

  try {
    const foundUser = await User.findById(userId);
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
        creator: userId,
        questions: [],
      });
    }

    for (let question of questions) {
      quiz = await addQuestion(quiz, question); // Ensure we await adding each question
    }

    const newQuiz = await quiz.save();
    return res.status(201).json(newQuiz);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const aiQuiz = async (req, res) => {
  try {
    // if (!isOpenAIKeyValid(openai)) {
    //   return res
    //     .status(500)
    //     .json({ message: "This feature is unavailable right now!" });
    // }

    const { input } = req.body; // topic description
    const { userId } = req.user;
    const prompt = `Generate a JSON object representing a quiz about "${input}". Include a title, a detailed description, and 5 questions with 4 answer options. Each question has this format const questionSchema = new Schema({
  question: { type: String, required: true },
  read_time: { type: Number, default: 5 },
  answer_time: { type: Number, default: 15 },
  answers: {
    type: [
      {
        text: { type: String, required: true },
        isCorrect: { type: Boolean, required: true },
      },
    ],
  },
});`;
    const user = await User.findById(userId);
    if (!user) {
      console.log("fuck", userId);
      return;
    }

    // Call OpenAI API to generate quiz
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 1000,
      temperature: 0.5,
    });

    // console.log("the response is", response.choices[0].message);
    //console.log("the quiz is", response.choices[0].message.content);
    const quizBody = JSON.parse(response.choices[0].message.content);
    //console.log("quiz", quizBody);
    //console.log("the title is", quizBody.title);
    let quiz = new Quiz({
      title: quizBody.title,
      description: quizBody.description,
      creator_name: user.username,
      creator: user._id,
      questions: [],
    });
    for (let question of quizBody.questions) {
      quiz = await addQuestion(quiz, question); // Ensure we await adding each question
    }
    const session = new Session({
      Quiz: quiz._id,
      Host: userId,
      Players: [],
      playerSocket: [],
    });

    res
      .status(201)
      .json({ message: "Quiz created successfully!", sessionId: session._id });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to create quiz", error: error.message });
  }
};

const getQuiz = async (req, res) => {
  const { quizId } = req.params;
  try {
    if (!mongoose.Types.ObjectId.isValid(quizId)) {
      return res.status(404).send("No such Quiz exists");
    }

    const quiz = await Quiz.findById(quizId).populate("questions");
    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }
    return res.status(200).json(quiz);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const quizzesFromUser = async (req, res) => {
  const { userId } = req.user;

  try {
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(404).send("No such User exists");
    }

    const user = await User.findById(userId);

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
  const { user_name } = req.params;
  try {
    const user = await User.findOne({ username: user_name });
    if (!user) {
      return res.status(404).json({ message: "User not found!" });
    }
    const quizzes = await Quiz.find({
      creator_name: user_name,
      published: true,
    });

    if (!quizzes) {
      return res.status(404).json({ message: "No quizzes found!" });
    }

    return res.status(200).json(quizzes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllQuizzes = async (_req, res) => {
  try {
    const quizes = await Quiz.find({ published: true });
    return res.status(200).send(quizes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteQuiz = async (req, res) => {
  const { quizId } = req.params;
  const { userId } = req.user;

  try {
    if (!mongoose.Types.ObjectId.isValid(quizId)) {
      return res.status(404).send("No such Quiz exists");
    }

    const quiz = await Quiz.findById(quizId);

    // check for right user
    if (quiz.creator.toString() !== userId) {
      return res.status(403).send("No permission to perform this action");
    }

    await Result.deleteMany({ quizId: quizId });

    await Question.deleteMany({
      _id: { $in: quiz.questions },
    });

    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    const deleteQuiz = await Quiz.findByIdAndDelete(quizId);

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
  aiQuiz,
};
