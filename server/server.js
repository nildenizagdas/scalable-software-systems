require("dotenv").config();
const http = require("http");
const mongoose = require("mongoose");
const app = require("./app");
const { setupSocketServer } = require("./socketServer");

const mongoUrl = process.env.MONGODB_URL;

mongoose
  .connect(mongoUrl)
  .then(() => console.log("MongoDB connected..."))
  .catch((err) => console.log(err));

const server = http.createServer(app);

// server.listen(PORT, HOST, () => {
//   console.log(`Server and Socket.IO running at http://localhost:${PORT}`);
// });


// const PORT = process.env.SERVER_PORT;
// const HOST = process.env.SERVER_HOST;

let PORT = 3000
server.listen(PORT, '0.0.0.0', () => {
   console.log(`Server and Socket.IO running at http://localhost:${PORT}`);
});

setupSocketServer(server);
