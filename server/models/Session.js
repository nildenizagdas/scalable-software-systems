const mongoose = require("mongoose");
const SessionSchema = new mongoose.Schema({
  Host: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  Quiz: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Quiz",
    required: true,
  },
  startTime: {
    type: Date,
    default: Date.now,
  },
  endTime: {
    type: Date,
  },
  Players: [
    {
      //players can be added later just give a empty array as default
      type: String,
      required: True,
    },
  ],
});
const Session = mongoose.model("Session", SessionSchema);
module.exports = Session;
