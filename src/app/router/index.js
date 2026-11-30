import { createRouter, createWebHistory } from 'vue-router'
import { site } from '../config/site.js'

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: () => import('../../domains/home/ui/HomePage.vue'), meta: { title: 'Início' } },
    { path: '/services', name: 'services', component: () => import('../../domains/services/ui/ServicesPage.vue'), meta: { title: 'Serviços' } },
    { path: '/about', name: 'about', component: () => import('../../domains/about/ui/AboutPage.vue'), meta: { title: 'Sobre' } },
    { path: '/contact', name: 'contact', component: () => import('../../domains/contact/ui/ContactPage.vue'), meta: { title: 'Contato' } },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('../../shared/ui/NotFoundPage.vue'), meta: { title: 'Página não encontrada' } },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.path !== from.path) return { top: 0 }
  },
})

router.afterEach((to) => {
  document.title = to.name === 'home'
    ? site.name
    : String(to.meta.title) + ' | ' + site.name
})
