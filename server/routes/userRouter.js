const {Router} = require('express')
const router = Router()
const { authenticateToken } = require("../middleware/authenticate");

const {
  registerUser,
  loginUser,
  logoutUser,
  deleteUser,
} = require('../controllers/userController.js')

router
  .post('/register', registerUser)
  .post('/login', loginUser)
  .post('/logout', logoutUser)
  .delete('/deleteUser', authenticateToken, deleteUser)

module.exports = router
