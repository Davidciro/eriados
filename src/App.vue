<script setup>
import { computed } from 'vue'
import { RouterLink, RouterView, useRouter } from 'vue-router'
import { useAuthStore } from './stores/auth'

const router = useRouter()
const authStore = useAuthStore()
const userEmail = computed(() => authStore.user?.email ?? '')

const signOut = async () => {
  await authStore.signOut()
  router.push('/')
}
</script>

<template>
  <!-- Este es el cascarón que SIEMPRE se verá (El menú) -->
  <header class="navbar">
    <div class="logo">
      <!-- Requisito: Logo siempre visible -->
      <RouterLink to="/">ERIADOS</RouterLink>
    </div>

    <nav class="nav-links">
      <!-- RouterLink cambia la URL sin recargar la página -->
      <RouterLink to="/">Inicio</RouterLink>
      <RouterLink to="/eventos">Eventos</RouterLink>
      <RouterLink to="/musica">Música</RouterLink>
      <RouterLink to="/biografia">Biografía</RouterLink>
      <RouterLink to="/merch">Merch</RouterLink>
      <RouterLink to="/portafolio">Portafolio</RouterLink>
      <RouterLink to="/contacto">Contacto</RouterLink>
      <template v-if="authStore.isAuthenticated">
        <button class="auth-action" @click.prevent="signOut">Cerrar sesión</button>
      </template>
      <template v-else>
        <RouterLink to="/login">Login</RouterLink>
        <RouterLink to="/registro">Registro</RouterLink>
      </template>
    </nav>
  </header>

  <!-- AQUÍ ESTÁ LA MAGIA -->
  <main class="main-content">
    <!-- RouterView es el "hueco" donde Vue inyectará el HomeView, EventsView, etc. según la URL -->
    <RouterView />
  </main>
</template>

<style>
/* Estilos globales (Fondo negro) */
body {
  margin: 0;
  font-family: 'Helvetica Neue', Arial, sans-serif;
  background-color: #0a0a0a; /* Un negro profundo y elegante */
  color: #f5f5f5; /* Texto casi blanco para que no canse la vista */
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 3rem;
  /* Borde inferior sutil y oscuro para separar el menú */
  border-bottom: 1px solid #222222;
}

.logo a {
  font-weight: 800;
  text-decoration: none;
  color: #ffffff; /* Logo blanco brillante */
  font-size: 1.5rem;
  letter-spacing: 2px;
}

.nav-links {
  display: flex;
  gap: 1.5rem;
}

.nav-links a {
  text-decoration: none;
  color: #888888; /* Gris medio para los links inactivos */
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  transition: color 0.2s ease;
}

/* El link activo o sobre el que pasas el mouse se vuelve blanco puro */
.nav-links a.router-link-active,
  .nav-links a:hover,
  .nav-links button:hover {
    color: #ffffff;
    font-weight: bold;
  }

  .auth-action {
    background: transparent;
    border: none;
    color: #888888;
    cursor: pointer;
    font-size: 0.85rem;
    text-transform: uppercase;
    letter-spacing: 1px;
    padding: 0;
  }

  .auth-action:disabled {
    opacity: 0.65;
    cursor: not-allowed;
  }

.main-content {
  min-height: calc(100vh - 80px);
}
</style>
  }
