const { Storage } = require("@google-cloud/storage");
const { validationResult } = require("express-validator");
const { BadRequestError } = require("../utils/errors"); // Define custom error handling as needed
const Quiz = require("../models/Quiz");

const storage = new Storage({
  projectId: "your-project-id",
  keyFilename: "./path/to/your/service-account-key.json", // Path to your GCP service account key file
});

const bucketName = "your-bucket-name"; // Replace with your GCS bucket name

const uploadGCS = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      throw new BadRequestError("Validation failed", errors.array());
    }

    if (!req.file) {
      throw new BadRequestError("No file uploaded");
    }

    const imageUrl = `https://storage.googleapis.com/${bucketName}/${req.file.filename}`;

    res.status(201).json({ imageUrl });
  } catch (err) {
    next(err);
  }
};

const updateQuestionImage = async (req, res, next) => {
  try {
    const { quizId, questionId } = req.params;
    const { imageUrl } = req.body;

    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
      throw new BadRequestError("Quiz not found");
    }

    const question = quiz.questions.id(questionId);
    if (!question) {
      throw new BadRequestError("Question not found");
    }

    question.imageUrl = imageUrl;
    await quiz.save();

    res.status(200).json(quiz);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  uploadGCS,
  updateQuestionImage,
};
