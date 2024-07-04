import { reactive } from "vue";

const userStorage = reactive({
  name: "",
  loggedIn: false,
  host: {
    isHost: false,
    pin: "",
  },

  setLoggedIn(username) {
    this.loggedIn = true;
    this.name = username;
    this.unsetHost();
  },
  setLoggedOut() {
    this.name = "";
    this.loggedIn = false;
    this.unsetHost();
  },
  setHost(pin) {
    this.host.isHost = true;
    this.host.pin = pin;
  },
  unsetHost() {
    this.host.isHost = false;
    this.host.pin = "";
  },
});

const playerStorage = reactive({
  name: "",

  setName(name) {
    this.name = name;
  },
});

//TODO: add more redundancy for stability
const quizstore = reactive({
  quiz: {
    title: "",
    description: "",
    creator_name: "",
    questions: [],
  },
  read_time_global: 15,
  answer_time_global: 30,
  published: true,

  updateReadTime() {
    for (const question of this.quiz.questions) {
      question.read_time = this.read_time_global;
    }
  },

  updateAnswerTime() {
    for (const question of this.quiz.questions) {
      question.answer_time = this.answer_time_global;
    }
  },

  addQuestion() {
    this.quiz.questions.push({
      read_time: this.read_time_global,
      answer_time: this.answer_time_global,
      question: "",
      answers: [
        { text: "", isCorrect: false },
        { text: "", isCorrect: false },
      ],
    });
    console.log("this.quiz.questions", this.quiz.questions);
  },

  removeQuestion(index) {
    if (this.quiz.questions.length > 1) {
      this.quiz.questions.splice(index, 1);
    }
    return;
  },

  //TODO: for more stable code, please add more validation...thx :*
  validateQuiz() {
    if (this.name === "" || this.loggedIn == false) {
      return { error: true, message: "Please log in to submit a quiz" };
    }

    if (this.quiz.title == "") {
      return { error: true, message: "Can not submit a quiz without a title" };
    }
    if (this.quiz.description == "") {
      return {
        error: true,
        message: "Can not submit a quiz without a description",
      };
    }
    for (const question of this.quiz.questions) {
      if (question.question == "") {
        return { error: true, message: "Can not submit an empty question" };
      }
      if (question.answers.some((answer) => answer.text == "")) {
        return {
          error: true,
          message: "Can not submit a question with an empty answer",
        };
      }
      if (question.answers.some((answer) => answer.isCorrect) == false) {
        return {
          error: true,
          message: "Every question needs atleast one correct answer",
        };
      }
    }
    return { error: false, message: "" };
  },

  addAnswer(questionindex) {
    if (this.quiz.questions[questionindex].answers.length < 4) {
      this.quiz.questions[questionindex].answers.push({
        text: "",
        isCorrect: false,
      });
    }
  },

  removeAnswer(questionindex, answerindex) {
    if (this.quiz.questions[questionindex].answers.length > 2) {
      this.quiz.questions[questionindex].answers.splice(answerindex, 1);
    }
  },

  canDeleteAnswer(questionindex) {
    if (this.quiz.questions[questionindex].answers.length > 2) {
      return true;
    }
    return false;
  },

  canAddAnswer(questionindex) {
    if (this.quiz.questions[questionindex].answers.length < 4) {
      return true;
    }
    return false;
  },

  resetQuiz() {
    this.read_time_global = 15;
    this.answer_time_global = 30;
    this.quiz = {
      title: "",
      description: "",
      creator_name: "",
      questions: [],
    };
  },
});

export { userStorage, playerStorage, quizstore };
