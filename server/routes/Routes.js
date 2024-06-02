const { Router } = require('express')
const Quiz = require('../models/Quiz')
const User = require('../models/User')

// import userController
const userController = require('../controllers/userController');
const { isValidPassword, passwordErrors } = require('./Utils.js')
const router = Router()

// USER ROUTES
router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // check password
    if (!isValidPassword(password)) {
      const errors = passwordErrors(password);
      return res.status(400).json({
        message: "Password validation failed", errors
      });
    }

    // check if username is taken
    const existingUsername = await User.findOne({ username });
    if (existingUsername) {
      return res.status(400).json({
        message: "Username is already taken!",
      });
    }

    // check for Email
    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      return res.status(400).json({
        message: "An account with this Email already exists!",
      });
    }

    const newUser = await userController.registerUser(username, email, password);
    res.status(201).json({
      message: "Registration was successful",
      user: newUser // Optionally include the new user object
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// NOTE: Login is usually a POST request 
router.post('/loginUser', async (req, res) => {
  try {
    const { username, password } = req.body
    const foundUser = await User.findOne({ username: username });

    if (!foundUser) {
      res.status(404).json({
        message: "User does not exist",
      });
    }

    const newLogin = await userController.loginUser(username, password);
    res.status(200).json({ message: "Login successful"}); // TODO: authentication token
  } catch (error) {
    res.status(401).json({ message: error.message }); // unauthorized
  }
})

// FIXME: what is the purpose of this 
router.get('/:user_name', async (req, res) => {
  const { user_name } = req.params
  try {
    const user = await User.findById(user_name)
    // const user = await Quiz.find() //FIXME - this is just a placeholder

    if (!user) throw new Error('No Quiz found')
    res.status(200).json(user)
  } catch { error => res.status(500).json({ message: error.message }) }
})

router.post('/:user_name/createQuiz', async (req, res) => {
  console.log(req.body)
  const { user_name } = req.params
  try {
    const user = await User.findOne({username :user_name})
    // TODO validate user
    if (!user) {
      res.status(500)
      return 
    }

    const newQuiz = new Quiz(req.body)
    const quiz = await newQuiz.save()
    // write to db
    user.quizzes.push(quiz._id)
    user.save()

    res.status(200).json(quiz)
  } catch { error => res.status(500).json({ message: error.message }) }
})

router.get('/:user_name/:quiz_id', async (req, res) => {
  const { user_name, quiz_id } = req.params
  try {
    const quiz = await Quiz.findById(quiz_id)
    if (!quiz) throw new Error('No Quiz found')
    res.status(200).json(quiz)
  } catch { error => res.status(500).json({ message: error.message }) }
})

router.delete('/:user_name/:quiz_id', async (req, res) => {
  const { user_name, quiz_id } = req.params
  try {
    const removed = await Quiz.findByIdAndDelete(quiz_id)
    if (!removed) throw Error('Something went wrong ')
    res.status(200).json(removed)
  } catch { error => res.status(500).json({ message: error.message }) }
})

module.exports = router
