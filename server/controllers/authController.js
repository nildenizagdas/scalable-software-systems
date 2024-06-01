const jwt = require('jsonwebtoken');
const { genAccessToken } = require('../middleware/authenticate.js')
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET || '4d15a204af45310f44e21e7717a342514c712cd2adfe456ae9797322191a85a6';

const handleRefreshTokens = async (req, res) => {
  try {
    const refreshToken = req.body.refreshToken; // Extract refreshToken from request body
    if (!refreshToken) return res.sendStatus(401); // Unauthorized

    jwt.verify(refreshToken, REFRESH_TOKEN_SECRET, (err, user) => {
      if (err) {
        return res.status(403).json({ message: "RefreshToken invalid" }); // Forbidden
      }
      const accessToken = genAccessToken({ username: user.username });
      res.json({ accessToken });
    });
  } catch (error) {
    console.error(error);
    res.sendStatus(500); 
  }
};

module.exports = { handleRefreshTokens };
