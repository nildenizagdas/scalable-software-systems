const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");
const userRouter = require("./routes/userRouter");
const quizRouter = require("./routes/quizRouter");
const authRouter = require("./routes/authRouter");

const app = express();

const mongoUrl = "your-mongo-url";

mongoose
  .connect(mongoUrl, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB connected..."))
  .catch((err) => console.log(err));

app.use(cors());
app.use(bodyParser.json());
app.use(cookieParser());

app.use("/api/", userRouter);
app.use("/api/", quizRouter);
app.use("/api/", authRouter);

module.exports = app;
