const User = require('../models/User.js');
const bcrypt = require("bcryptjs");
const SALT_FACTOR = 10;
const cookieparser = require('cookie-parser');
const { isValidPassword, passwordErrors } = require('./Utils.js')

const { 
  genAccessToken, 
  genRefreshToken, 
  removeRefreshToken, 
} = require('../middleware/authenticate.js')

const registerUser = async (req, res) => {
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

    const hashedPassword = await bcrypt.hash(password, SALT_FACTOR)
    const newUser = new User({
      username: username,
      email: email,
      password: hashedPassword
    })
    const savedUser = await newUser.save();

    res.status(201).json({
      message: "Registration was successful",
      user: savedUser 
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

const loginUser = async (req, res) => {
  try {
    const { username, password } = req.body
    const foundUser = await User.findOne({ username: username });

    if (!foundUser) {
      res.status(404).json({
        message: "User does not exist",
      });
      return; // 05.06.24: added return, otherwise backend crashes if user does not exist
    }
    const isMatch = await foundUser.comparePassword(password);

    if (isMatch) {
      const accessToken = genAccessToken(username);
      const refreshToken = genRefreshToken(username);

      res.status(200).json({ 
        message: "User Login Successful!",
        jwt: accessToken,
        refreshToken: refreshToken,
        username: username,
      }); 

    }
    else {
      res.status(401).json({ message: "Password incorrect!"});
    }
  } catch (error) {
    res.status(401).json({ message: error.message }); // unauthorized
  }
}

const logoutUser = async (req, res) => {
  const { refreshToken } = req.body;
  removeRefreshToken(refreshToken)
  res.send("User logged out successfully! (was authorized!)");
}

const deleteUser = async (req, res) => {
  try {
    const { username } = req.body

    if (!username) {
      return res.status(400).json({ message: "No Username specified" });
    }

    const findUser = await User.findOne({ username });

    if (!findUser) {
      return res.status(404).json({ message: "User does not exist" });
    }

    const isDeleted = await User.findOneAndDelete({ username });

    if (isDeleted) {
      res.status(200).json({ 
        message: "User " + username + " was deleted!"
      });
    } else {
      res.status(500).json({
        message: "User Deletion failed"
      })
    }

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

module.exports = { registerUser,
  loginUser,
  logoutUser,
  deleteUser
};
