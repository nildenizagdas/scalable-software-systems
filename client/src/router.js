import { createWebHistory, createRouter } from 'vue-router'

import HomePage from './views/HomePage.vue'
import QuizCreation from './views/QuizCreation.vue'
import UserQuizzes from './views/UserQuizzes.vue'
import SingleQuiz from './views/SingleQuiz.vue'
import NotFound from './views/404NotFound.vue'

import user from './globalStorage.js'

const routes = [
  // Default: Homepage
  { path: '/', component: HomePage },
  
  // Create a quiz
  { path: '/create', component: QuizCreation },

  // Own quizzes
  { path: '/mine', props: {user_name: user.name}, component: UserQuizzes },

  // Quizzes of specific user
  // props = true -> route.params are set as component props
  { path: '/user/:user_name', props: true, component: UserQuizzes },

  // Single quiz of specific user
  { path: '/user/:user_name/:quiz_id', props: true, component: SingleQuiz },

  { path: '/:pathMatch(.*)*', name: '404NotFound', component: NotFound },
]

const router = createRouter({
  // createWebHistory makes it seem as if the app is using real URLs
  history: createWebHistory(),
  routes,
})

export default router