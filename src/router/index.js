import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { useAuthStore } from '../stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'inicio',
      component: HomeView,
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
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/LoginView.vue'),
      meta: { guestOnly: true },
    },
    {
      path: '/registro',
      name: 'registro',
      component: () => import('../views/RegisterView.vue'),
      meta: { guestOnly: true },
    },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

router.beforeEach(async (to) => {
  const authStore = useAuthStore()

  if (!authStore.initialized) {
    await authStore.initAuth()
  }

  if (to.meta.guestOnly && authStore.isAuthenticated) {
    return { name: 'inicio' }
  }

  return true
})

export default router
