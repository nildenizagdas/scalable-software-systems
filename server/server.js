require("dotenv").config();
const http = require("http");
const mongoose = require("mongoose");
const app = require("./app");
const { setupSocketServer } = require("./socketServer");

const mongoUrl = process.env.MONGODB_URL;
const PORT = process.env.SERVER_PORT;
const HOST = process.env.SERVER_HOST;

mongoose
  .connect(mongoUrl)
  .then(() => console.log("MongoDB connected..."))
  .catch((err) => console.log(err));

const server = http.createServer(app);

server.listen(PORT, HOST, () => {
  console.log(`Server and Socket.IO running at http://localhost:${PORT}`);
});

setupSocketServer(server);
