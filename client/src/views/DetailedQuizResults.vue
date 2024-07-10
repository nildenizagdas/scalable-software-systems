<template>
  <div v-if="quiz.questions && quiz.questions.length > 0" class="w-full">
    <div
      v-for="(question, index) in quiz.questions"
      :key="index"
      class="mt-20 mb-20 flex justify-center">
      <QuizQuestionDisplay
        :answer_options="formatAnswers(question.answers)"
        :question_text="question.question"
        :question_index="index + 1"
        :question_amount="quiz.questions.length"
        :current_stage="current_stage"
        :answer_distribution="
          answer_distribution_per_question[index]
        "></QuizQuestionDisplay>
      <div v-if="question_results[index]">
        <div
          v-for="(result, res_index) in question_results[index].results"
          :key="res_index"
          class="bg-custom-color mt-10 mb-10 p-4 text-lg w-2/3 rounded-md">
          <p>
            {{ result.playerName }} chose Option
            {{ result.selectedAnswer + 1 }} at time {{ result.time }} and
            received {{ result.score }} points
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { API } from "../api";
import QuizQuestionDisplay from "../components/QuizQuestionDisplay.vue";

export default {
  name: "DetailedQuizResults",
  props: {
    quizId: String,
    userId: String,
    sessionId: String,
  },
  components: {
    QuizQuestionDisplay,
  },
  data() {
    return {
      quiz: {},
      current_stage: "displayOnly",
      question_results: [],
      answer_distribution_per_question: [],
    };
  },
  async mounted() {
    try {
      const response = await API.get("/" + this.userId + "/" + this.quizId);
      console.log(response);
      this.quiz = response.data;
    } catch (error) {
      console.log("Could not get Detailed Results for selected Session");
      this.$router.push({ name: "404NotFound" });
    }

    // initiate array to save answerdistribution for each question
    this.answer_distribution_per_question = Array.from(
      { length: this.quiz.questions.length },
      () => Array(4).fill(null)
    );

    for (let i = 0; i < this.quiz.questions.length; i++) {
      try {
        const response = await API.get(
          "/quizzes/getQuestionResult/" +
            this.quizId +
            "/" +
            this.sessionId +
            "/" +
            i
        );
        console.log(response);

        // save result object for question i
        this.question_results[i] = response.data;

        // count how often each answer was selected
        let count_0 = 0;
        let count_1 = 0;
        let count_2 = 0;
        let count_3 = 0;
        this.question_results[i].results.forEach((item) => {
          if (item.selectedAnswer === 0) {
            count_0++;
          }
          if (item.selectedAnswer === 1) {
            count_1++;
          }
          if (item.selectedAnswer === 2) {
            count_2++;
          }
          if (item.selectedAnswer === 3) {
            count_3++;
          }
        });

        // Set answer distribution
        this.answer_distribution_per_question[i][0] = count_0;
        this.answer_distribution_per_question[i][1] = count_1;
        this.answer_distribution_per_question[i][2] = count_2;
        this.answer_distribution_per_question[i][3] = count_3;
      } catch (error) {
        console.log("Could not get Detailed Results for selected Session");
        this.$router.push({ name: "404NotFound" });
      }
    }
    console.log("test" + this.question_results[0].results);
  },
  methods: {
    formatAnswers(answers) {
      return answers.map((answer) => answer.text);
    },
  },
};
</script>

<style scoped></style>
