// require ("dotenv").config() // TODO: create .env
const jwt = require("jsonwebtoken");
let refreshTokens = [];
const ACCESS_TOKEN_SECRET =
  process.env.ACCESS_TOKEN_SECRET ||
  "c168b09983a883846d879d51628f117feb3935286d72391053a21cf4e90dd8ab";
const REFRESH_TOKEN_SECRET =
  process.env.REFRESH_TOKEN_SECRET ||
  "4d15a204af45310f44e21e7717a342514c712cd2adfe456ae9797322191a85a6";

const genAccessToken = (username, user_id) => {
  const payload = { username, user_id };
  return jwt.sign(payload, ACCESS_TOKEN_SECRET, {
    expiresIn: "1h",
  });
};

const genRefreshToken = (username, user_id) => {
  const payload = { username, user_id };
  const refreshToken = jwt.sign(payload, REFRESH_TOKEN_SECRET, {
    expiresIn: "90d",
  });
  refreshTokens.push(refreshToken);
  return refreshToken;
};

const removeRefreshToken = (token) => {
  refreshTokens = refreshTokens.filter(
    (refreshToken) => refreshToken !== token,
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
  if (socket.handshake.query && socket.handshake.query.token) {
    jwt.verify(
      socket.handshake.query.token,
      ACCESS_TOKEN_SECRET,
      (err, decoded) => {
        if (err) {
          return next(new Error("Authentication failed"));
        }
        socket.decoded = decoded;
        next();
      },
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
