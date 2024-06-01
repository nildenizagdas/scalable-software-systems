const { Router } = require('express')
const router = Router()
const { authenticateToken } = require('../middleware/authenticate.js')
const { registerUser, loginUser, logoutUser, deleteUser } = require('../controllers/userController.js')

router.post("/register", registerUser)
router.post("/login", loginUser)
router.get("/logout", authenticateToken ,logoutUser)
router.delete("/deleteUser", deleteUser)

module.exports = router
