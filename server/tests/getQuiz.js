const axios = require('axios');

const userName = 'example_user';
const quizId = '665b14d9d82993165efdc607';

axios.get(`http://35.240.34.54:3000/api/${userName}/${quizId}`, {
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
