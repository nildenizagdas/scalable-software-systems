const { Router } = require('express')
const router = Router()

const { 
  handleRefreshTokens
} = require('../controllers/authController.js')

router.post('/token', handleRefreshTokens);

module.exports = router
