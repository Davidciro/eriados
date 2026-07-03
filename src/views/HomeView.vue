<template>
  <div class="home-container">
    <!-- 1. JUMBOTRON (Portada) -->
    <section class="jumbotron">
      <div class="jumbotron-content">
        <h1>ERIADOS</h1>
        <p>Bienvenidos al sitio oficial</p>
      </div>
    </section>

    <!-- 2. SECCIÓN DE NOTICIAS -->
    <section class="news-section">
      <h2>Últimas Noticias</h2>

      <!-- Estado de carga -->
      <div v-if="isLoading" class="loading">Cargando noticias...</div>

      <!-- Estado de error -->
      <div v-else-if="error" class="error">Error: {{ error }}</div>

      <!-- Carrusel de noticias -->
      <div v-else class="carousel-wrapper">
        <button class="carousel-btn prev" @click="scrollCarousel('left')">❮</button>

        <div class="news-carousel" ref="carousel">
          <article v-for="item in news" :key="item.id" class="news-card">
            <img v-if="item.image_url" :src="item.image_url" :alt="item.title" class="news-image" />

            <div class="news-content">
              <h3>{{ item.title }}</h3>
              <p>{{ item.content }}</p>
              <small>{{ new Date(item.published_at).toLocaleDateString() }}</small>
            </div>
          </article>
        </div>

        <button class="carousel-btn next" @click="scrollCarousel('right')">❯</button>

        <p v-if="news.length === 0" class="no-data">No hay noticias publicadas aún.</p>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useNews } from '../composables/useNews'

const { news, isLoading, error, fetchNews } = useNews()
const carousel = ref(null)

const scrollCarousel = (direction) => {
  if (!carousel.value) return

  // Buscamos la primera tarjeta para saber exactamente cuánto mide
  const card = carousel.value.querySelector('.news-card')
  if (!card) return

  // El desplazamiento será el ancho real de la tarjeta + 32px (que equivalen a los 2rem de gap)
  const scrollAmount = card.offsetWidth + 32

  if (direction === 'left') {
    carousel.value.scrollBy({ left: -scrollAmount, behavior: 'smooth' })
  } else {
    carousel.value.scrollBy({ left: scrollAmount, behavior: 'smooth' })
  }
}

onMounted(() => {
  fetchNews()
})
</script>

<style scoped>
.jumbotron {
  height: 60vh;
  background-image: url('https://via.placeholder.com/1920x1080/1a1a1a/ffffff?text=FOTO+DE+LA+BANDA');
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  border-bottom: 1px solid #1a1a1a;
}

.jumbotron-content {
  background: rgba(0, 0, 0, 0.6);
  padding: 3rem 5rem;
  border-radius: 8px;
}

.jumbotron h1 {
  font-size: 4rem;
  margin: 0;
  letter-spacing: 5px;
}

.news-section {
  padding: 4rem 3rem;
  max-width: 1200px;
  margin: 0 auto;
}

.news-section h2 {
  text-align: center;
  margin-bottom: 3rem;
  font-size: 2rem;
  text-transform: uppercase;
  letter-spacing: 2px;
}

/* --- ESTILOS DEL CARRUSEL --- */
.carousel-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%; /* Obligamos al contenedor a usar todo el espacio */
}

.news-carousel {
  display: flex;
  gap: 2rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
  padding-bottom: 1rem;
  width: 100%; /* El carrusel también debe tomar el 100% */

  -ms-overflow-style: none;
  scrollbar-width: none;
}
.news-carousel::-webkit-scrollbar {
  display: none;
}

.news-card {
  /* Al usar flex: 0 0, obligamos a las tarjetas a mantener su ancho sin aplastarse.
     (100% - 4rem) / 3 calcula el espacio para 3 tarjetas restando 2 espacios (gaps) de 2rem */
  flex: 0 0 calc((100% - 4rem) / 3);
  box-sizing: border-box; /* Evita que los bordes descuadren la medida */
  scroll-snap-align: start;

  background-color: #1a1a1a;
  border: 1px solid #222;
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.2s ease;
}

.news-card:hover {
  border-color: #444;
}

.news-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.news-content {
  padding: 1.5rem;
}

.news-content h3 {
  margin-top: 0;
  color: #fff;
  font-size: 1.2rem;
}

.news-content p {
  color: #aaa;
  line-height: 1.6;
  font-size: 0.95rem;
}

.news-content small {
  color: #666;
  display: block;
  margin-top: 1rem;
}

/* --- BOTONES DEL CARRUSEL --- */
.carousel-btn {
  background-color: #1a1a1a;
  color: #fff;
  border: 1px solid #333;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  z-index: 2;
  font-size: 1.2rem;
  transition: background-color 0.2s;
}

.carousel-btn:hover {
  background-color: #333;
}

.carousel-btn.prev {
  left: -50px;
}

.carousel-btn.next {
  right: -50px;
}

.loading,
.error,
.no-data {
  text-align: center;
  padding: 2rem;
  color: #888;
  width: 100%;
}
.error {
  color: #ff6b6b;
}

/* --- RESPONSIVIDAD --- */
@media (max-width: 1024px) {
  .news-card {
    /* 2 tarjetas en tablets */
    flex: 0 0 calc((100% - 2rem) / 2);
  }
}

@media (max-width: 768px) {
  .news-card {
    /* 1 tarjeta en móviles */
    flex: 0 0 100%;
  }
  .carousel-btn.prev {
    left: -10px;
  }
  .carousel-btn.next {
    right: -10px;
  }
}
</style>
