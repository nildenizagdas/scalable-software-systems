const axios = require('axios');

// Define the data for the new user
const userData = {
  refreshToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6ImV4YW1wbGVfdXNlciIsImlhdCI6MTcxNzI1NzEzMiwiZXhwIjoxNzI1MDMzMTMyfQ.hCJv4q9YBXVSd_xyXDfe-1YTC6_qsGEut0YvnUvTa_w'
};

const headers = {
  'authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6ImV4YW1wbGVfdXNlciIsImlhdCI6MTcxNzA4NDQ5NiwiZXhwIjoxNzE3MDg4MDk2fQ.dHQ9HhLLaMee0u2S0ahiUXYYOP7PZQpoUPrqSQ0JnOk'
}

// Send a get request to the /createUser endpoint
axios.get('http://localhost:3000/api/logout', {
  params: userData, 
  headers: headers
})
  .then(response => {
    console.log('Respose received:', response.data);
  })
  .catch(error => {
    console.error(error.response.data);
  });
