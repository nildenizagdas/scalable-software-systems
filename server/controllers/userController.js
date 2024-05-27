const User = require('../models/User.js');
const bcrypt = require("bcryptjs");
const SALT_FACTOR = 10;

// FIXME: Remove
const registerUser = async (username, email, password) => {
  try {
    const hashedPassword = await bcrypt.hash(password, SALT_FACTOR)

    const newUser = new User({
      username: username,
      email: email,
      password: hashedPassword
    })

    const savedUser = await newUser.save();

    return savedUser;
  } catch (error) {
    throw new Error('Registration failed!');
  }
}

const loginUser = async (username, password) => {
  try {
    // Test login password
    const foundUser = await User.findOne({ username: username });

    const isMatch = await foundUser.comparePassword(password);
    return isMatch;
  } catch (error) {
    throw new Error('Error during User login');
  }
}

module.exports = { registerUser, loginUser };
