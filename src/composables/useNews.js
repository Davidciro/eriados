// src/composables/useNews.js
import { ref } from 'vue'
import { supabase } from '../services/supabase'

export function useNews() {
  const news = ref([])
  const isLoading = ref(false)
  const error = ref(null)

  const fetchNews = async () => {
    isLoading.value = true
    error.value = null

    try {
      // Hacemos la consulta a la tabla 'news' ordenada por fecha
      const { data, error: err } = await supabase
        .from('news')
        .select('*')
        .order('published_at', { ascending: false })

      if (err) throw err

      news.value = data
    } catch (err) {
      console.error('Error cargando noticias:', err.message)
      error.value = err.message
    } finally {
      isLoading.value = false
    }
  }

  return {
    news,
    isLoading,
    error,
    fetchNews,
  }
}
