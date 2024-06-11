const axios = require("axios");
// Assuming your server is running on localhost:3000
const baseUrl = "http://localhost:3000/api";

// Replace this with an actual userId from your database for a realistic test
const userId = "6663d2d687b07e3171bf8933";

axios
  .get(`${baseUrl}/${userId}/quizzes`)
  .then((response) => {
    console.log("User quizzes:", response.data);
  })
  .catch((error) => {
    if (error.response) {
      console.error("Error fetching user quizzes:", error.response.data);
    } else if (error.request) {
      console.error("No response received:", error.request);
    } else {
      console.error("Error:", error.message);
    }
  });
