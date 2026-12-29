import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import './style.css'

const emptyRoute = { render: () => null }
const routes = [
  '/', '/about', '/services', '/work', '/team', '/contact',
  '/quote', '/start-project', '/insights', '/careers'
].map(path => ({ path, component: emptyRoute }))
routes.push({ path: '/:pathMatch(.*)*', redirect: '/' })

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

createApp(App).use(router).mount('#app')
