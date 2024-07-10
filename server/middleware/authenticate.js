require("dotenv").config();
const jwt = require("jsonwebtoken");
let refreshTokens = [];
const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET;
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET;

const genAccessToken = (username, userId) => {
  const payload = { username, userId };
  return jwt.sign(payload, ACCESS_TOKEN_SECRET, {
    expiresIn: "1h",
  });
};

const genRefreshToken = (username, userId) => {
  const payload = { username, userId };
  const refreshToken = jwt.sign(payload, REFRESH_TOKEN_SECRET, {
    expiresIn: "90d",
  });
  refreshTokens.push(refreshToken);
  return refreshToken;
};

const removeRefreshToken = (token) => {
  refreshTokens = refreshTokens.filter(
    (refreshToken) => refreshToken !== token
  );
};

// https://mattermost.com/blog/json-web-token-jwt-authentication-in-nodejs-applications/
const authenticateToken = (req, res, next) => {
  const token = req.headers["authorization"]?.split(" ")[1];

  if (!token) {
    res.writeHead(401, { "Content-Type": "text/plain" });
    res.end("Not authorized. No access token!");
    return;
  }

  // Verify if the token is valid
  jwt.verify(token, ACCESS_TOKEN_SECRET, (err, user) => {
    if (err) {
      res.writeHead(403, { "Content-Type": "text/plain" });
      res.end("Could not verify token");
      return;
    }
    req.user = user;
    next();
  });
};

const authenticateSocket = (socket, next) => {
  if (socket.handshake.auth && socket.handshake.auth.token) {
    jwt.verify(
      socket.handshake.auth.token,
      ACCESS_TOKEN_SECRET,
      (err, decoded) => {
        if (err) {
          return next(new Error("Authentication failed"));
        }
        socket.decoded = decoded;
        next();
      }
    );
  } else {
    next(new Error("Authentication failed"));
  }
};

module.exports = {
  authenticateToken,
  authenticateSocket,
  genAccessToken,
  genRefreshToken,
  removeRefreshToken,
};
