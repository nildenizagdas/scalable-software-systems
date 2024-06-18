// const Result = require("../models/Quiz_Result");
// const Session = require("../models/Session");
// const { Schema } = mongoose;

// const createResult = async (req, res) => {
//   const { sessionID, playerName, selected_options, startTime } = req.body;

//   try {
//     const session = await Session.findByID(sessionID);
//     if (!session) {
//       return res.status(404).json({ message: "not found Session" });
//     }

//     if (!session.Players.includes(playerName)) {
//       return res
//         .status(404)
//         .json({ message: "the player u looking not in the session is" });
//     }
//     const existingResult = await Result.findOne({
//       session: session._id,
//       "userAnswers.playerName": playerName,
//     });
//     if (!existingResult) {
//       const newResult = new Result({
//         session: session._id,
//         userAnswers: [{ playerName, answers: userAnswers }],
//       });
//       await newResult.save();
//       res.status(201).json(newResult);
//     } else {
//       existingResult.userAnswers.push({ playerName, answers: userAnswers });
//       await existingResult.save();
//       res.status(200).json(existingResult);
//     }
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };
// module.exports = { createResult };
