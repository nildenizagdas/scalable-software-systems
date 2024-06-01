const { Router } = require('express')
const router = Router()
const { authenticateToken } = require('../middleware/authenticate.js')
const { registerUser, loginUser, logoutUser } = require('../controllers/userController.js')
const refreshTokens = [];

router.post("/register", registerUser)
router.post("/login", loginUser)
router.get("/logout", authenticateToken ,logoutUser)

module.exports = router
