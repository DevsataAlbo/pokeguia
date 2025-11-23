<template>
  <div class="login-container">
    <div class="container">
      <div class="row justify-content-center align-items-center min-vh-100">
        <div class="col-md-5">
          <div class="card shadow-lg border-0">
            <div class="card-body p-5">
              <div class="text-center mb-4">
                <img
                  src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png"
                  alt="Pikachu"
                  class="pokemon-logo mb-3" />
                <h2 class="fw-bold text-primary">Pokeguía</h2>
                <p class="text-muted">Inicia sesión para explorar</p>
              </div>

              <form @submit.prevent="iniciarSesion">
                <div class="mb-3">
                  <label class="form-label fw-semibold">
                    <i class="bi bi-envelope-fill me-2"></i>
                    Correo electrónico
                  </label>
                  <input
                    v-model="email"
                    type="email"
                    class="form-control form-control-lg"
                    placeholder="correo@ejemplo.com"
                    required />
                </div>

                <div class="mb-4">
                  <label class="form-label fw-semibold">
                    <i class="bi bi-lock-fill me-2"></i>
                    Contraseña
                  </label>
                  <input
                    v-model="password"
                    type="password"
                    class="form-control form-control-lg"
                    placeholder="Ingresa tu contraseña"
                    required />
                </div>

                <div v-if="error" class="alert alert-danger" role="alert">
                  <i class="bi bi-exclamation-triangle-fill me-2"></i>
                  {{ error }}
                </div>

                <div class="d-grid gap-2">
                  <button
                    type="submit"
                    class="btn btn-primary btn-lg"
                    :disabled="cargando">
                    <span v-if="cargando">
                      <span class="spinner-border spinner-border-sm me-2"></span>
                      Ingresando...
                    </span>
                    <span v-else>
                      <i class="bi bi-box-arrow-in-right me-2"></i>
                      Ingresar
                    </span>
                  </button>

                  <button
                    type="button"
                    class="btn btn-outline-secondary"
                    @click="registrarUsuario"
                    :disabled="cargando">
                    <i class="bi bi-person-plus me-2"></i>
                    Registrarse
                  </button>
                </div>
              </form>

              <div class="text-center mt-4">
                <small class="text-muted">
                  <i class="bi bi-info-circle me-1"></i>
                  Asegúrate de configurar Firebase en src/firebase.js
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase'

const router = useRouter()

const email = ref('')
const password = ref('')
const error = ref('')
const cargando = ref(false)

const iniciarSesion = async () => {
  error.value = ''
  cargando.value = true

  try {
    await signInWithEmailAndPassword(auth, email.value, password.value)
    router.push('/home')
  } catch (err) {
    console.error('Error al iniciar sesión:', err)
    if (err.code === 'auth/user-not-found') {
      error.value = 'Usuario no encontrado. Verifica tu correo.'
    } else if (err.code === 'auth/wrong-password') {
      error.value = 'Contraseña incorrecta.'
    } else if (err.code === 'auth/invalid-email') {
      error.value = 'Correo electrónico inválido.'
    } else if (err.code === 'auth/invalid-credential') {
      error.value = 'Credenciales inválidas. Verifica tus datos.'
    } else {
      error.value = 'Error al iniciar sesión. Verifica tu configuración de Firebase.'
    }
  } finally {
    cargando.value = false
  }
}

const registrarUsuario = async () => {
  if (!email.value || !password.value) {
    error.value = 'Por favor completa todos los campos'
    return
  }

  if (password.value.length < 6) {
    error.value = 'La contraseña debe tener al menos 6 caracteres'
    return
  }

  error.value = ''
  cargando.value = true

  try {
    await createUserWithEmailAndPassword(auth, email.value, password.value)
    router.push('/home')
  } catch (err) {
    console.error('Error al registrar usuario:', err)
    if (err.code === 'auth/email-already-in-use') {
      error.value = 'Este correo ya está registrado. Intenta iniciar sesión.'
    } else if (err.code === 'auth/weak-password') {
      error.value = 'La contraseña es muy débil. Usa al menos 6 caracteres.'
    } else {
      error.value = 'Error al registrar usuario. Verifica tu configuración de Firebase.'
    }
  } finally {
    cargando.value = false
  }
}
</script>

<style scoped>
.login-container {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}

.pokemon-logo {
  width: 120px;
  height: 120px;
  animation: bounce 2s infinite;
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.card {
  border-radius: 1rem;
}

.form-control:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25);
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
}

.btn-primary:hover {
  background: linear-gradient(135deg, #5568d3 0%, #63408a 100%);
}
</style>
