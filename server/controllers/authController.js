const jwt = require("jsonwebtoken");
const { genAccessToken } = require("../middleware/authenticate.js");
const REFRESH_TOKEN_SECRET =
  process.env.REFRESH_TOKEN_SECRET ||
  "4d15a204af45310f44e21e7717a342514c712cd2adfe456ae9797322191a85a6";

const handleRefreshTokens = async (req, res) => {
  try {
    const refreshToken = req.body.refreshToken;
    if (!refreshToken) return res.sendStatus(401);

    jwt.verify(refreshToken, REFRESH_TOKEN_SECRET, (err, user) => {
      if (err) {
        return res.status(403).json({ message: "RefreshToken invalid" });
      }
      const accessToken = genAccessToken(user.username, user.user_id);
      res.json({ accessToken });
    });
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
  }
};

module.exports = { handleRefreshTokens };
