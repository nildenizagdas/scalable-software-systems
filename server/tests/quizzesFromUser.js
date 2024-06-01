const axios = require('axios');

const userName = 'example_user';

axios.get(`http://localhost:3000/api/${userName}/quizzes`, {
  headers: {
    'Authorization': 'Bearer YOUR_TOKEN_HERE' // Include your token for authentication
  }
})
  .then(response => {
    console.log('User quizzes:\n', response.data);
  })
  .catch(error => {
    console.error('Error fetching user quizzes:\n', error.response ? error.response.data : error.message);
  });
