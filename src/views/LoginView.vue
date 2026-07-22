<template>
  <div class="auth-page">
    <div class="auth-card">
      <h1>Iniciar sesión</h1>
      <form @submit.prevent="onSubmit">
        <label>
          Email
          <input type="email" v-model="email" required />
        </label>
        <label>
          Contraseña
          <input type="password" v-model="password" required />
        </label>

        <button type="submit" :disabled="isLoading">
          {{ isLoading ? 'Ingresando...' : 'Ingresar' }}
        </button>

        <p class="auth-switch">
          ¿No tienes cuenta? <RouterLink to="/registro">Regístrate</RouterLink>
        </p>

        <p v-if="showConfirmationNotice" class="warning-box">
          ⚠️ {{ error }}
        </p>
        <p v-else-if="error" class="error-message">{{ error }}</p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, onMounted } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()
const email = ref('')
const password = ref('')
const error = computed(() => authStore.error)
const showConfirmationNotice = computed(
  () => error.value?.toLowerCase().includes('confirmado')
)

const onSubmit = async () => {
  await authStore.signIn(email.value, password.value)
  if (!authStore.error) {
    router.push('/')
  }
}

onMounted(() => {
  authStore.clearError()
})
</script>

<style scoped>
.auth-page {
  min-height: calc(100vh - 80px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.auth-card {
  width: min(420px, 100%);
  background: #121212;
  border: 1px solid #2a2a2a;
  border-radius: 16px;
  padding: 2.5rem;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.2);
}

.auth-card h1 {
  margin: 0 0 1.5rem;
  font-size: 2rem;
}

.auth-card label {
  display: block;
  margin-bottom: 1rem;
  color: #e0e0e0;
}

.auth-card input {
  width: 100%;
  margin-top: 0.5rem;
  padding: 0.85rem 1rem;
  border: 1px solid #333;
  border-radius: 12px;
  background: #0f0f0f;
  color: #f5f5f5;
}

button {
  width: 100%;
  margin-top: 1rem;
  padding: 0.95rem 1rem;
  border: none;
  border-radius: 12px;
  background: #ff3366;
  color: #fff;
  font-weight: 700;
  cursor: pointer;
}

button:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.auth-switch {
  margin: 1rem 0 0;
  font-size: 0.95rem;
}

.error-message {
  margin-top: 1rem;
  color: #ff6b6b;
}

.warning-box {
  margin-top: 1rem;
  padding: 1rem 1.1rem;
  border-radius: 14px;
  background: rgba(255, 217, 102, 0.12);
  color: #ffd966;
  border: 1px solid rgba(255, 217, 102, 0.35);
  line-height: 1.5;
}
</style>
