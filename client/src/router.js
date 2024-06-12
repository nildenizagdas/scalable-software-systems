import { createWebHistory, createRouter } from 'vue-router'

import HomePage from './views/HomePage.vue'
import QuizCreation from './views/QuizCreation.vue'
import UserQuizzes from './views/UserQuizzes.vue'
import SingleQuiz from './views/SingleQuiz.vue'
import NotFound from './views/404NotFound.vue'

import {userStorage as user} from './globalStorage.js'

const routes = [
  // Default: Homepage
  { path: '/', name: "HomePage", component: HomePage },
  
  // Create a quiz
  { path: '/create', name: 'QuizCreation', component: QuizCreation },

  // Own quizzes
  { path: '/mine', name: 'UserQuizzes', props: {user_name: user.name}, component: UserQuizzes },

  // Quizzes of specific user
  // props = true -> route.params are set as component props
  { path: '/user/:user_name', props: true, component: UserQuizzes },

  // Single quiz of specific user
  { path: '/user/:user_name/:quiz_id', name: 'SingleQuiz', props: true, component: SingleQuiz },

  // Edit quiz in QuizCreation
  { path: '/user/:user_name/:quiz_id/edit', props: true, component: QuizCreation },

  { path: '/:pathMatch(.*)*', name: '404NotFound', component: NotFound },
]

const router = createRouter({
  // createWebHistory makes it seem as if the app is using real URLs
  history: createWebHistory(),
  routes,
  // when using back and forward buttons in browser scroll back to last position
  scrollBehavior(to, from, savedPosition) {
    return savedPosition || { top: 0 }

    // For the advanced stuff:
    /* // eslint-disable-next-line
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve(savedPosition || { top: 0 })
      }, 500)
    }) */
  }
})

export default router