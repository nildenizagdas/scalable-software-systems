import { createWebHistory, createRouter } from "vue-router";

import HomePage from "./views/HomePage.vue";

import { userStorage as user } from "./globalStorage.js";

const routes = [
  // Default: Homepage
  { path: "/", name: "HomePage", component: HomePage },

  // Create a quiz
  {
    path: "/create",
    name: "QuizCreation",
    component: import("./views/QuizCreation.vue"),
  },

  // Own quizzes
  {
    path: "/mine",
    name: "UserQuizzes",
    props: { user_name: user.name },
    component: import("./views/UserQuizzes.vue"),
  },

  // Quizzes of specific user
  // props = true -> route.params are set as component props
  {
    path: "/user/:user_name",
    props: true,
    component: import("./views/UserQuizzes.vue"),
  },

  // Single quiz of specific user
  {
    path: "/user/:user_name/:quiz_id",
    name: "SingleQuiz",
    props: true,
    component: import("./views/SingleQuiz.vue"),
  },

  // Edit quiz in QuizCreation
  {
    path: "/user/:user_name/:quiz_id/edit",
    props: true,
    component: import("./views/QuizCreation.vue"),
  },

  // Join Quiz
  // { path: '/play/:session_id', props: true, component: import('./views/PlayQuiz.vue') },

  // Play Quiz //TODO: add user_ID
  {
    path: "/play/:quiz_id",
    props: true,
    component: () => import("./views/PlayQuiz.vue"),
  },

  //  Start Game
  //{ path: '/startGame', props: { user, quiz }, component: () => import('./views/StartGame.vue') },

  // Catch all 404
  {
    path: "/:pathMatch(.*)*",
    name: "404NotFound",
    component: import("./views/404NotFound.vue"),
  },
];

const router = createRouter({
  // createWebHistory makes it seem as if the app is using real URLs
  history: createWebHistory(),
  routes,
  // when using back and forward buttons in browser scroll back to last position
  scrollBehavior(to, from, savedPosition) {
    return savedPosition || { top: 0 };

    // For the advanced stuff:
    /* // eslint-disable-next-line
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve(savedPosition || { top: 0 })
      }, 500)
    }) */
  },
});

export default router;
