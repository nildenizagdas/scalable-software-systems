const axios = require('axios');

const createQuiz = async () => {
  try {
    const user_name = 'example_user'; // Replace with actual username
    const url = `http://localhost:3000/api/${user_name}/createQuiz`; // Replace with your actual server address

    const payload = {
      title: "Sample Quiz",
      description: "This is a sample quiz description",
      Questionlist: [
        {
          read_time: 30,
          answer_time: 30,
          question: "What is 2 + 2?",
          answers: [
            { text: "3", isCorrect: false },
            { text: "4", isCorrect: true }
          ]
        },
        {
          read_time: 30,
          answer_time: 30,
          question: "What is the capital of France?",
          answers: [
            { text: "Berlin", isCorrect: false },
            { text: "Paris", isCorrect: true }
          ]
        }
      ]
    };

    // Client-side validation before sending the request
    for (const question of payload.Questionlist) {
      const { question: questionText, answers } = question;

      if (!questionText || !answers || answers.length < 2 || answers.length > 4) {
        throw new Error('Each question must have between 2 and 4 answer options');
      }

      const hasCorrectAnswer = answers.some(answer => answer.isCorrect);

      if (!hasCorrectAnswer) {
        throw new Error('Each question must have at least one correct answer');
      }
    }

    const response = await axios.post(url, payload, {
      headers: {
        'Content-Type': 'application/json'
      }
    });

    console.log('Quiz created successfully:', response.data);
  } catch (error) {
    console.error('Error creating quiz:', error.response ? error.response.data : error.message);
  }
};

createQuiz();
