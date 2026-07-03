<script setup>
// Importamos los componentes del router
import { RouterLink, RouterView } from 'vue-router'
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
.nav-links a:hover {
  color: #ffffff;
  font-weight: bold;
}

.main-content {
  min-height: calc(100vh - 80px);
}
</style>
