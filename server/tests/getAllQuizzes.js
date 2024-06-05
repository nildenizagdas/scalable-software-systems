const axios = require('axios');

axios.get('http://35.240.34.54:3000/api/allQuizzes')
  .then(response => {
    console.log('All quizzes:\n', response.data);
  })
  .catch(error => {
    console.error('Error fetching all quizzes:\n', error.response ? error.response.data : error.message);
  });
