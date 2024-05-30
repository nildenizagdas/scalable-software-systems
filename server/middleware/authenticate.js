// require ("dotenv").config() // TODO: create .env
const jwt = require('jsonwebtoken')
const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET || 'c168b09983a883846d879d51628f117feb3935286d72391053a21cf4e90dd8ab';
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET || '4d15a204af45310f44e21e7717a342514c712cd2adfe456ae9797322191a85a6';

// https://mattermost.com/blog/json-web-token-jwt-authentication-in-nodejs-applications/
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];

  //Extracting token from authorization header
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).send("Not authorized. No access token!");
  }

  //Verifying if the token is valid.
  jwt.verify(token, ACCESS_TOKEN_SECRET, (err, user) => {
    if (err) {
      console.log(err);
      return res.status(403).send("Could not verify token");
    }
    req.user = user;
  });
  next();
};

module.exports = {authenticateToken};
