import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'inicio',
      component: HomeView, // El Home sí lo cargamos de inmediato
    },
    {
      path: '/eventos',
      name: 'eventos',
      component: () => import('../views/EventsView.vue'),
    },
    {
      path: '/musica',
      name: 'musica',
      component: () => import('../views/MusicView.vue'),
    },
    {
      path: '/biografia',
      name: 'biografia',
      component: () => import('../views/BioView.vue'),
    },
    {
      path: '/merch',
      name: 'merch',
      component: () => import('../views/MerchView.vue'),
    },
    {
      path: '/contacto',
      name: 'contacto',
      component: () => import('../views/ContactView.vue'),
    },
    {
      path: '/portafolio',
      name: 'portafolio',
      component: () => import('../views/PortfolioView.vue'),
    },
  ],
  // Esto hace que al cambiar de ruta, la página siempre vuelva arriba
  scrollBehavior(to, from, savedPosition) {
    return { top: 0 }
  },
})

export default router
