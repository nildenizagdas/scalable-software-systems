const axios = require('axios');

const username = 'example_user';

axios.get(`http://localhost:3000/api/${username}/quizzes`, {
  headers: {
    'Authorization': 'Bearer YOUR_TOKEN_HERE' // Include your token for authentication
  }
})
  .then(response => {
    console.log('User quizzes:\n', response.data);
  })
  .catch(error => {
    console.log("No response received")
  });
