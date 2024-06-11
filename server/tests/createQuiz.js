const axios = require("axios");

// Define the userId and username
const userId = "665b2220c3673037933df5f4"; // Replace with the actual user ID

// Define the quiz details
const quizDetails = {
  title: "Sample Quiz Title",
  description:
    "This is a sample description for the quiz or something like that",
};

// Define the API endpoint
const apiEndpoint = `http://localhost:3000/users/${userId}/createQuiz`;

// Make the POST request to create the quiz
axios
  .post(apiEndpoint, quizDetails)
  .then((response) => {
    console.log("Quiz created successfully:", response.data);
  })
  .catch((error) => {
    console.error(
      "Error creating quiz:",
      error.response ? error.response.data : error.message,
    );
  });
