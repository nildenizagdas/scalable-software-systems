import { createWebHistory, createRouter } from "vue-router";
import HomePage from "./views/HomePage.vue";
import { userStorage as user } from "./globalStorage.js";

const routes = [
  { path: "/", name: "HomePage", component: HomePage },

  // CREATE, VIEW, EDIT QUIZ
  {
    path: "/create",
    name: "QuizCreation",
    component: () => import("./views/QuizCreation.vue"),
  },

  {
    path: "/generate-ai-quiz",
    name: "GenerateAIQuiz",
    component: import("./views/GenerateAIQuiz.vue"),
  },

  {
    path: "/mine",
    name: "UserQuizzes",
    props: { user_name: user.name },
    component: () => import("./views/UserQuizzes.vue"),
  },

  {
    path: "/user/:user_name",
    props: true,
    component: () => import("./views/UserQuizzes.vue"),
  },

  {
    path: "/browse",
    props: false,
    component: () => import("./views/BrowseQuizzes.vue"),
  },

  {
    path: "/user/:quizId/results",
    props: true,
    component: () => import("./views/UserQuizResults.vue"),
  },

  {
    path: "/user/:userId/:quizId/:sessionId/results",
    props: true,
    component: () => import("./views/DetailedQuizResults.vue"),
  },

  {
    path: "/user/:user_name/:quizId",
    name: "SingleQuiz",
    props: true,
    component: () => import("./views/SingleQuiz.vue"),
  },

  {
    path: "/user/:user_name/:quizId/edit",
    props: true,
    component: () => import("./views/QuizCreation.vue"),
  },

  // PLAYING QUIZ
  {
    path: "/join/:pin?", // '?' makes the parameter optional
    name: "JoinQuiz",
    props: true,
    component: () => import("./views/JoinQuizView.vue"),
  },

  /* LOBBY */
  {
    path: "/lobby/:sessionId/host",
    name: "HostLobby",
    props: true,
    component: () => import("./views/HostLobby.vue"),
  },
  {
    path: "/lobby/:sessionId",
    name: "PlayerLobby",
    props: true,
    component: () => import("./views/PlayerLobby.vue"),
  },

  /* GAME */
  {
    path: "/host/:sessionId",
    name: "HostGame",
    props: true,
    component: () => import("./views/HostGame.vue"),
  },

  {
    path: "/play/:sessionId/",
    name: "PlayerGame",
    props: true,
    component: () => import("./views/PlayerGame.vue"),
  },

  // Catch all 404
  {
    path: "/:pathMatch(.*)*",
    name: "404NotFound",
    component: import("./views/404NotFound.vue"),
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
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
