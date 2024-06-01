const axios = require('axios');
const userName='example_user'

axios.get(`http://localhost:3000/api/${userName}/quizzes`, {
  headers: {
    'Authorization': 'Bearer YOUR_ACTUAL_TOKEN'
  }
})
.then(response => {
  console.log('User quizzes:', response.data);
})
.catch(error => {
  if (error.response) {

    console.error('Error fetching user quizzes:', error.response.data);
  } else if (error.request) {
    console.error('No response received:', error.request);
  } else {
    console.error('Error:', error.message);
  }
});
