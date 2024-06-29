import { reactive } from 'vue'

const userStorage = reactive({
  name: "",
  loggedIn: false,

  setLoggedIn(username) {
    this.loggedIn = true
    this.name = username
  },
  setLoggedOut() {
    this.name = ""
    this.loggedIn = false
  }
})

//TODO: add more redundancy for stability
const quizstore = reactive({
    quiz: {
        title: '',
        description: '',
        creator: '',
        Questionlist: [
          {
            read_time: 0,
            answer_time: 0,
            question: '',
            answers: [
              { text: '', isCorrect: false },
              { text: '', isCorrect: false }
            ]
          }
        ]  
    },
    read_time_global: 15,
    answer_time_global: 30,

    updateReadTime() {
        for (const question of this.quiz.Questionlist) {
            question.read_time = this.read_time_global;
        } 
    },

    updateAnswerTime() {
        for (const question of this.quiz.Questionlist) {
            question.answer_time = this.answer_time_global;
        } 
    },

    addQuestion() {
        this.quiz.Questionlist.push({
          read_time: this.read_time_global,
          answer_time: this.answer_time_global,
          question: '',
          answers: [
            { text: '', isCorrect: false },
            { text: '', isCorrect: false }
          ]
        });
      },

      removeQuestion(index) {
        if (this.quiz.Questionlist.length > 1) {
          this.quiz.Questionlist.splice(index, 1);
        }
        return;
      },

      //TODO: for more stable code, please add more validation...thx :*
      validateQuiz() {
        if (this.name === '' || this.loggedIn == false) {
          return {error: true, message: 'Please log in to submit a quiz'}
        }

        if (this.quiz.title == '') {
          return {error: true, message: 'Can not submit a quiz without a title'}
        }
        if (this.quiz.description == '') {
          return {error: true, message: 'Can not submit a quiz without a description'}
        }
        for (const question of this.quiz.Questionlist) {
          if (question.question == '') {
            return {error: true, message: 'Can not submit an empty question'};
          }
          if (question.answers.some(answer => answer.text == '')) {
            return {error: true, message: 'Can not submit a question with an empty answer'};
          }
          if (question.answers.some(answer => answer.isCorrect) == false) {
            return {error: true, message: 'Every question needs atleast one correct answer'};
          }
        }
        return {error: false, message: ''};
      },

      addAnswer(questionindex) {
        if (this.quiz.Questionlist[questionindex].answers.length < 4) {
            this.quiz.Questionlist[questionindex].answers.push({ text: '', isCorrect: false });
        }
      },

      removeAnswer(questionindex, answerindex) {
        if (this.quiz.Questionlist[questionindex].answers.length > 2) {
            this.quiz.Questionlist[questionindex].answers.splice(answerindex, 1);
        }
      },

      canDeleteAnswer(questionindex) {
        if (this.quiz.Questionlist[questionindex].answers.length > 2) {
          return true;
        }
        return false;
      },

      canAddAnswer(questionindex) {
        if (this.quiz.Questionlist[questionindex].answers.length < 4) {
          return true;
        }
        return false;
      },

      resetQuiz() {
        this.read_time_global = 15;
        this.answer_time_global = 30;
        this.quiz = {
            title: '',
            description: '',
            creator: '',
            Questionlist: [
              {
                read_time: 0,
                answer_time: 0,
                question: '',
                answers: [
                  { text: '', isCorrect: false },
                  { text: '', isCorrect: false }
                ]
              }
            ]
        };
    }
});

export { userStorage, quizstore }