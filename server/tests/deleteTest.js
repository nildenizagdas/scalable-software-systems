const axios = require('axios');

// Define the data for the user to delete
const userData = {
  username: 'valentin',
};

// Send a DELETE request to the /deleteUser endpoint with query parameters
axios.delete('http://localhost:3000/api/deleteUser', { data: userData })
  .then(response => {
    console.log('User was deleted\n', response.data);
  })
  .catch(error => {
    if (error.response) {
      console.error('Error response received:\n', error.response.data);
    } else {
      console.error('No server response received:\n', error.message);
    }
  });
