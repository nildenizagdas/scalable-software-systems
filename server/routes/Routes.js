const { Router } = require('express')
const Quiz = require('../models/Quiz')
const User = require('../models/User')
const jwt = require('jsonwebtoken');
// const bodyParser = require('body-parser');
// const dotenv = require('dotenv');

// import userController
const userController = require('../controllers/userController');
const { isValidPassword, passwordErrors } = require('./Utils.js')
const router = Router()

// TODO: create .env and store token there
const authMiddleware = require('../middleware/authenticate.js')
const refreshTokens = [];
const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET || 'c168b09983a883846d879d51628f117feb3935286d72391053a21cf4e90dd8ab';
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET || '4d15a204af45310f44e21e7717a342514c712cd2adfe456ae9797322191a85a6';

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
      user: newUser 
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// NOTE: Login is usually a POST request 
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body
    const foundUser = await User.findOne({ username: username });

    if (!foundUser) {
      res.status(404).json({
        message: "User does not exist",
      });
    }

    const login = await userController.loginUser(username, password);
    
    if (login) {

      // Generate JWT Token
      const accessToken = jwt.sign({username: username}, ACCESS_TOKEN_SECRET, { expiresIn: '1h' });
      // res.cookie('jwt', accessToken, { httpOnly: true });

      // const refreshToken = jwt.sign({ username: username }, REFRESH_TOKEN_SECRET);
      // refreshTokens.push(refreshToken);

      res.status(200).json({ 
        message: "User Login Successful!",
        jwt: accessToken,
        // accessToken,
        // refreshToken
        // user: foundUser,
      }); 

    }
    else {
      res.status(401).json({ message: "Password incorrect!"});
    }
    
  } catch (error) {
    res.status(401).json({ message: error.message }); // unauthorized
  }
})

// NOTE: TEST
router.get("/logout", authMiddleware.authenticateToken, (req, res) => {
  res.send("User logged out successfully! (was authorized!)");
});

// https://mattermost.com/blog/json-web-token-jwt-authentication-in-nodejs-applications/
router.post('/token', (req, res) => {
  const { token: refreshToken } = req.body;
  if (!refreshToken) {
    return res.status(401).send('No refresh token provided!');
  }
  if (!refreshTokens.includes(refreshToken)) {
    return res.status(403).send('Invalid Refresh Token');
  }

  jwt.verify(refreshToken, REFRESH_TOKEN_SECRET, (err, user) => {
    if (err) return res.status(403).send('Could not Verify Refresh Token');

    const newToken = jwt.sign({ username: username }, ACCESS_TOKEN_SECRET, { expiresIn: '1h' });
    res.json({ accessToken: newToken });
  });
});


router.get('/:user_name', async (req, res) => {
  const { user_name } = req.params
  try {
    const user = await User.findById(user_name)
    // const user = await Quiz.find() //FIXME - this is just a placeholder

    if (!user) throw new Error('No Quiz found')
    res.status(200).json(user)
  } catch { error => res.status(500).json({ message: error.message }) }
})


// QUIZ ROUTES
router.post('/:user_name/createQuiz', async (req, res) => {
  const { user_name } = req.params
  const newQuiz = new Quiz(req.body)
  try {
    const quiz = await newQuiz.save()
    if (!quiz) throw new Error('Something went wrong saving the Quiz')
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
