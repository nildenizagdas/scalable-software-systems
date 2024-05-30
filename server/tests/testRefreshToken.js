const axios = require('axios');

// Example refresh token to be sent in the request body
const refreshToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6ImV4YW1wbGVfdXNlciIsImlhdCI6MTcxNzA4NzQwOX0.Y_rCCvJ4ObELY02AIeANiWW64l6PgDJ6I9DqnMIfnzQ';

// URL of the server endpoint
const url = 'http://localhost:3000/api/token';

// Send the POST request with the refresh token in the request body
axios.post(url, { token: refreshToken })
  .then(response => {
    // Log the response data
    console.log('New access token:', response.data.accessToken);
  })
  .catch(error => {
    // Handle error
    console.error('Error:', error.response.data);
  });
