import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import './style.css'

const routes = [
  { path: '/', component: () => import('./App.vue'), props: { page: 'home' } },
  { path: '/about', component: () => import('./App.vue'), props: { page: 'about' } },
  { path: '/services', component: () => import('./App.vue'), props: { page: 'services' } },
  { path: '/work', component: () => import('./App.vue'), props: { page: 'work' } },
  { path: '/team', component: () => import('./App.vue'), props: { page: 'team' } },
  { path: '/contact', component: () => import('./App.vue'), props: { page: 'contact' } },
  { path: '/quote', component: () => import('./App.vue'), props: { page: 'quote' } },
  { path: '/insights', component: () => import('./App.vue'), props: { page: 'insights' } },
  { path: '/careers', component: () => import('./App.vue'), props: { page: 'careers' } },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]
const router = createRouter({ history: createWebHistory(), routes, scrollBehavior: () => ({ top: 0 }) })
createApp(App).use(router).mount('#app')