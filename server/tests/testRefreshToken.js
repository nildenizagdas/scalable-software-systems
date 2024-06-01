const axios = require('axios');

// Define the refresh token
const refreshToken = 'seyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6ImV4YW1wbGVfdXNlciIsImlhdCI6MTcxNzI2ODE1MSwiZXhwIjoxNzI1MDQ0MTUxfQ.h4Jza4styBl3PDR0zy2sZMGYNUL-DPGGcIqsQypCvk4';

axios.post('http://localhost:3000/api/token', { refreshToken })
  .then(response => {
    console.log('New access token:', response.data.accessToken);
  })
  .catch(error => {
    console.error('Error refreshing token:', error.response ? error.response.data : error.message);
  });
