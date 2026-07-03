<template>
  <div class="view-container">
    <!-- Aquí irá todo el HTML visual de esta sección -->
    <h1>Portafolio</h1>
  </div>
</template>

<script setup>
// Aquí irá toda la lógica de Javascript para conectarse a Supabase.
// Al usar "script setup", el código es mucho más limpio. Todo lo que
// declares aquí (variables, funciones) estará disponible automáticamente en el template.

import { ref, onMounted } from 'vue'

// (Dejar vacío por ahora hasta que empecemos a traer datos)
</script>

<style scoped>
/* El atributo "scoped" es clave: asegura que los estilos CSS que pongas aquí 
   SOLO afecten a esta vista en particular, sin dañar el diseño global */
.view-container {
  padding: 2rem;
  /* Aquí le daremos el estilo minimalista más adelante */
}
</style>
