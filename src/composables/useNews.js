// src/composables/useNews.js
import { ref } from 'vue'
import { supabase } from '../services/supabase'

const SELECTED_NEWS_FIELDS = ['id', 'title', 'content', 'image_url', 'published_at']
const DEFAULT_PAGE_SIZE = 10

const news = ref([])
const isLoading = ref(false)
const error = ref(null)
const total = ref(0)
const page = ref(1)
const pageSize = ref(DEFAULT_PAGE_SIZE)

export function useNews() {
  const fetchNews = async ({
    limit = pageSize.value,
    page: requestedPage = page.value,
    refresh = false,
  } = {}) => {
    if (isLoading.value) return
    if (
      !refresh &&
      news.value.length > 0 &&
      requestedPage === page.value &&
      limit === pageSize.value
    )
      return

    isLoading.value = true
    error.value = null

    try {
      const from = (requestedPage - 1) * limit
      const to = from + limit - 1

      const {
        data,
        error: err,
        count,
      } = await supabase
        .from('news')
        .select(SELECTED_NEWS_FIELDS.join(','), { count: 'exact' })
        .order('published_at', { ascending: false })
        .range(from, to)

      if (err) throw err

      news.value = data ?? []
      total.value = count ?? news.value.length
      page.value = requestedPage
      pageSize.value = limit
    } catch (err) {
      const message = err?.message ?? String(err)
      console.error('Error cargando noticias:', err)
      error.value = message
    } finally {
      isLoading.value = false
    }
  }

  const refreshNews = () => fetchNews({ refresh: true })

  return {
    news,
    isLoading,
    error,
    total,
    page,
    pageSize,
    fetchNews,
    refreshNews,
  }
}
