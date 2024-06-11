const axios = require("axios");

const userID = "665a77e760bf2ecda2e45763";
const quizId = "665e50e3d1862099ecc7e33e";

axios
  .get(`http://localhost:3000/api/${userID}/${quizId}`, {
    headers: {
      Authorization: "Bearer YOUR_TOKEN_HERE", // Include your token for authentication
    },
  })
  .then((response) => {
    console.log("Quiz details:\n", response.data);
  })
  .catch((error) => {
    console.error(
      "Error fetching quiz:\n",
      error.response ? error.response.data : error.message,
    );
  });
