const axios = require('axios');

const userName = 'example_user';
const quizId = '665b12a9d82993165efdc5ed';

axios.get(`http://localhost:3000/api/${userName}/${quizId}`, {
  headers: {
    'Authorization': 'Bearer YOUR_TOKEN_HERE' // Include your token for authentication
  }
})
  .then(response => {
    console.log('Quiz details:\n', response.data);
  })
  .catch(error => {
    console.error('Error fetching quiz:\n', error.response ? error.response.data : error.message);
  });
