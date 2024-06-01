import { createMemoryHistory, createRouter } from 'vue-router'

import QuizCreation from './views/QuizCreation.vue'
import QuizList from './views/QuizList.vue'

const routes = [
  { path: '/', component: QuizList },
  { path: '/create', component: QuizCreation },
]

const router = createRouter({
  history: createMemoryHistory(),
  routes,
})

export default router