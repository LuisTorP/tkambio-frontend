<script setup lang="ts"></script>

<template>
  <div class="login-view">
    <div class="login-container">
      <h1>Iniciar Sesión</h1>
      <form class="login-form" @submit.prevent="handleLogin">
        <div class="form-group">
          <label for="email">Correo Electrónico</label>
          <input
            id="email"
            v-model="email"
            type="email"
            placeholder="correo@ejemplo.com"
            required
          />
        </div>
        <div class="form-group">
          <label for="password">Contraseña</label>
          <input id="password" v-model="password" type="password" placeholder="••••••••" required />
        </div>
        <div v-if="error" class="error-message">
          {{ error }}
        </div>
        <button type="submit" class="btn-login" :disabled="loading">
          {{ loading ? 'Iniciando sesión...' : 'Iniciar Sesión' }}
        </button>
      </form>
    </div>
  </div>
</template>

<script lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { authService } from '@/services/auth.service'

export default {
  name: 'LoginView',
  setup() {
    const router = useRouter()
    const email = ref('')
    const password = ref('')
    const loading = ref(false)
    const error = ref<string | null>(null)

    const handleLogin = async () => {
      if (!email.value || !password.value) {
        error.value = 'Por favor, complete todos los campos'
        return
      }

      loading.value = true
      error.value = null

      try {
        const response = await authService.login({
          email: email.value,
          password: password.value,
        })

        if (response.success) {
          router.push('/private/reports')
        } else {
          error.value = response.message || 'Error al iniciar sesión'
        }
      } catch (err) {
        error.value =
          err instanceof Error
            ? err.message
            : 'Error al iniciar sesión. Verifique sus credenciales.'
        console.error('Error en login:', err)
      } finally {
        loading.value = false
      }
    }

    return {
      email,
      password,
      loading,
      error,
      handleLogin,
    }
  },
}
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;
@use '@/assets/styles/mixins' as *;

.login-view {
  min-height: 100vh;
  @include flex-center;
  background-color: $gray-50;
  padding: $spacing-md;
}

.login-container {
  width: 100%;
  max-width: 400px;
  background-color: $white;
  padding: $spacing-2xl;
  border-radius: $border-radius-lg;
  box-shadow: $shadow-lg;

  h1 {
    text-align: center;
    margin-bottom: $spacing-xl;
    color: $primary-color;
  }
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: $spacing-lg;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: $spacing-sm;

  label {
    font-weight: $font-weight-medium;
    color: $gray-700;
    font-size: $font-size-sm;
  }

  input {
    padding: $spacing-md;
    border: $border-width-thin solid $gray-300;
    border-radius: $border-radius-md;
    font-size: $font-size-base;
    transition: border-color $transition-fast;

    &:focus {
      outline: none;
      border-color: $primary-color;
    }

    &::placeholder {
      color: $gray-400;
    }
  }
}

.error-message {
  color: #dc2626;
  background-color: #fef2f2;
  border: 1px solid #fecaca;
  padding: $spacing-md;
  border-radius: $border-radius-sm;
  font-size: $font-size-sm;
  text-align: center;
  margin-top: $spacing-md;
}

.btn-login {
  @include button-primary;
  width: 100%;
  padding: $spacing-md;
  margin-top: $spacing-md;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
}
</style>
