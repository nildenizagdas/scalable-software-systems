const User = require("../models/User.js");
const bcrypt = require("bcryptjs");
const SALT_FACTOR = 10;
const { isValidPassword, passwordErrors } = require("./Utils.js");

const {
  genAccessToken,
  genRefreshToken,
  removeRefreshToken,
} = require("../middleware/authenticate.js");

const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // check password
    if (!isValidPassword(password)) {
      const errors = passwordErrors(password);
      return res.status(400).json({
        message: "Password Creation Failed!",
        errors,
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

    const hashedPassword = await bcrypt.hash(password, SALT_FACTOR);
    const newUser = new User({
      username: username,
      email: email,
      password: hashedPassword,
    });
    const savedUser = await newUser.save();

    return res.status(201).json({
      message: "Registration was successful",
      user: savedUser,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;
    // console.log(username + " " + password);
    const foundUser = await User.findOne({ username: username });

    if (!foundUser) {
      return res.status(404).json({
        message: "User does not exist",
      });
    }
    const isMatch = await foundUser.comparePassword(password);

    if (isMatch) {
      const userId = foundUser._id;
      const accessToken = genAccessToken(username, userId);
      const refreshToken = genRefreshToken(username, userId);

      return res.status(200).json({
        message: "User Login Successful!",
        jwt: accessToken,
        refreshToken: refreshToken,
        username: username,
      });
    } else {
      return res.status(401).json({ message: "Password incorrect!" });
    }
  } catch (error) {
    res.status(401).json({ message: error.message }); // unauthorized
  }
};

const logoutUser = async (req, res) => {
  const { refreshToken } = req.body;
  removeRefreshToken(refreshToken);
  res.send("User logged out successfully!");
};

const deleteUser = async (req, res) => {
  try {
    const { userId } = req.body;

    const isDeleted = await User.findByIdAndDelete(userId);

    if (isDeleted) {
      return res.status(200).json({
        message: "User " + username + " was deleted!",
      });
    } else {
      return res.status(500).json({
        message: "User Deletion failed",
      });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  deleteUser,
};
