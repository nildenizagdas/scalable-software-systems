const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const userRouter = require("./routes/userRouter.js");
const quizRouter = require("./routes/quizRouter.js");
const authRouter = require("./routes/authRouter.js");
const resultRouter = require("./routes/resultRouter.js");

const app = express();

app.use(cors()); // to allow cross origin requests
app.use(bodyParser.json()); // to convert the request into JSON

app.use("/api/", userRouter);
app.use("/api/", authRouter);
app.use("/api/", quizRouter);
app.use("/api/", resultRouter);

module.exports = app;
