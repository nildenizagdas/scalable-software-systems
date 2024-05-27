const axios = require('axios');
const falsePassword = 'jfkdslfjadslkjfdsalfjf' 
const correctPassword = 'G1jfdsalkfjaslkf!g' 

// Define the data for the new user
const userData = {
  username: 'example_user',
  password: correctPassword
};

// Send a POST request to the /createUser endpoint
axios.post('http://localhost:3000/api/loginUser', userData)
  .then(response => {
    console.log('Respose received:', response.data);
  })
  .catch(error => {
    console.error('No Response received:', error.response.data);
  });
