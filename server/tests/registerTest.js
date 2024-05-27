const axios = require('axios');

// Define the data for the new user
const userData = {
  username: 'example_user',
  email: 'user@example.com',
  password: 'G1jfdsalkfjaslkf!g'
};

// Send a POST request to the /createUser endpoint
axios.post('http://localhost:3000/api/register', userData)
  .then(response => {
    console.log('server reponse was received:\n', response.data);
  })
  .catch(error => {
    console.error('No server response received:\n', error.response.data);
  });
