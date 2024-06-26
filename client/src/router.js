import { createWebHistory, createRouter } from "vue-router";
import HomePage from "./views/HomePage.vue";
import { userStorage as user } from "./globalStorage.js";

const routes = [
  { path: "/", name: "HomePage", component: HomePage },

  {
    path: "/create",
    name: "QuizCreation",
    component: () => import("./views/QuizCreation.vue"), // Corrected
  },

  {
    path: "/mine",
    name: "UserQuizzes",
    props: { user_name: user.name },
    component: () => import("./views/UserQuizzes.vue"), // Corrected
  },

  {
    path: "/user/:user_name",
    props: true,
    component: () => import("./views/UserQuizzes.vue"), // Corrected
  },

  {
    path: "/user/:user_name/:quiz_id",
    name: "SingleQuiz",
    props: true,
    component: () => import("./views/SingleQuiz.vue"), // Corrected
  },

  {
    path: "/user/:user_name/:quiz_id/edit",
    props: true,
    component: () => import("./views/QuizCreation.vue"), // Corrected
  },
  {
    path: "/session/:sessionId",
    name: "WaitingRoom",
    props: true,
    component: () => import("./views/WaitingRoom.vue"),
  },

  {
    path: "/user/play/:quiz_id",
    name: "PlayQuiz",
    props: true,
    component: () => import("./views/PlayQuiz.vue"), // Already correct
  },

  {
    path: "/lobby/:quiz_id",
    name: "Lobby",
    props: true,
    component: () => import("./views/QuizLobby.vue"),
  },

  {
    path: "/player/join",
    name: "JoinQuiz",
    component: () => import("./views/JoinQuiz.vue"), // Assuming dynamic import is desired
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
