const axios = require("axios");

const userId = "665b2220c3673037933df5f4";
const quizId = "";
const questionId = "";
const jwt = "";

axios
  .edit(
    `http://localhost:3000/api/users/${userId}/quizzes/${quizId}/questions/${questionId}`,
    {
      headers: {
        authorization: "Bearer " + jwt, // Include your token for authentication
      },
    },
  )
  .then((response) => {
    console.log("Quiz deleted:\n", response.data);
  })
  .catch((error) => {
    console.error(
      "Error deleting quiz:\n",
      error.response ? error.response.data : error.message,
    );
  });
