const Result = require('../models/Result');
const Question = require('../models/Question');
const Leaderboard = require('../models/Leaderboard');

module.exports = (io) => {
    io.on('connection', (socket) => { // Listen for new client connections
      console.log('New client connected');
      socket.on('startGame', async (data) => {
        console.log(`Game started for session: ${sessionId}`);
        try {
            const {user_id,quiz_id} = data;
          const leaderboard = new Leaderboard({ sessionId, scores: [] });
          await leaderboard.save();
          io.to(sessionId).emit('gameStarted', { message: 'Game has started!' });
        } catch (error) {
          console.error('Error initializing leaderboard:', error);
        }
      });
      socket.on('submitAnswer', async (data) => {
        const { sessionId, userId, questionId, selectedOptions, time } = data;
        console.log(`Answer received for session: ${sessionId}, user: ${userId}`);
        try{

        }
      }
    }

}