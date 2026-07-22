import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { supabase } from '../services/supabase'

const getAuthErrorMessage = (err) => {
  if (!err) return null

  if (err.code === 'email_not_confirmed' || err.message?.includes('email_not_confirmed')) {
    return 'Tu correo no ha sido confirmado. Revisa tu bandeja de entrada para validar la cuenta.'
  }

  if (err.code === 'invalid_login_credentials' || err.message?.includes('invalid_login_credentials')) {
    return 'Email o contraseña incorrectos.'
  }

  return err.message ?? String(err)
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const session = ref(null)
  const isLoading = ref(false)
  const error = ref(null)
  const initialized = ref(false)

  const isAuthenticated = computed(() => !!user.value)

  const setSession = (sessionData) => {
    session.value = sessionData
    user.value = sessionData?.user ?? null
  }

  const initAuth = async () => {
    if (initialized.value) return
    isLoading.value = true
    error.value = null

    const { data, error: err } = await supabase.auth.getSession()

    if (err) {
      error.value = getAuthErrorMessage(err)
    } else {
      setSession(data.session)
    }

    initialized.value = true
    isLoading.value = false

    supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession)
    })
  }

  const signUp = async (email, password) => {
    isLoading.value = true
    error.value = null

    const { data, error: err } = await supabase.auth.signUp({
      email,
      password,
    })

    if (err) {
      error.value = getAuthErrorMessage(err)
    } else {
      setSession(data.session)
    }

    isLoading.value = false
  }

  const signIn = async (email, password) => {
    isLoading.value = true
    error.value = null

    const { data, error: err } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (err) {
      error.value = getAuthErrorMessage(err)
    } else {
      setSession(data.session)
    }

    isLoading.value = false
  }

  const signOut = async () => {
    isLoading.value = true
    error.value = null

    const { error: err } = await supabase.auth.signOut()

    if (err) {
      error.value = getAuthErrorMessage(err)
    } else {
      setSession(null)
    }

    isLoading.value = false
  }

  const clearError = () => {
    error.value = null
  }

  return {
    user,
    session,
    isLoading,
    error,
    initialized,
    isAuthenticated,
    signIn,
    signUp,
    signOut,
    initAuth,
    clearError,
  }
})
