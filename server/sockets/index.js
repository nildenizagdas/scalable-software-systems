const Result = require('../models/Result');
const Question = require('../models/Question');
const Session = require('../models/Session');
const Quiz = require('../models/Quiz')
const Result = require('../models/Quiz_Result')
const Leaderboard = require('../models/Leaderboard');
const Session = require('../models/Session');

module.exports = (io) => {
    io.on('connection', (socket) => { // Listen for new client connections
      console.log('New client connected');
      socket.on('startGame', async (data) => {
        console.log(`Game started for session: ${sessionId}`);
        const {user_id,quiz_id} = data;

        try {
            // const quiz= await Quiz.findById(quiz_id);
            // const user = await User.findById(user_id)
            const session = new Session({Host: user_id,Quiz: quiz_id, Players: []})
            await session.save();
            const leaderboard = new Leaderboard({ sessionId: session._id, scores: [] });
            await leaderboard.save();
            io.emit('gameStarted', { message: 'Game has started!',sessionId });
        } catch (error) {
          console.error('Error initializing leaderboard:', error);
        }
      });
      socket.on('submitAnswer', async (data) => {
        const { sessionId,player, questionId, selectedOptions, time } = data;
        console.log(`Answer received for session: ${sessionId}, user: ${userId}`);
        try{

        }
      }
    }

}