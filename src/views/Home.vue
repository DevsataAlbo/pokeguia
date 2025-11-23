<template>
  <div class="home-container">
    <!-- Navbar -->
    <nav class="navbar navbar-dark bg-primary shadow-sm">
      <div class="container-fluid">
        <span class="navbar-brand mb-0 h1">
          <i class="bi bi-app-indicator me-2"></i>
          Pokeguía
        </span>
        <div class="d-flex align-items-center gap-3">
          <span class="text-white">
            <i class="bi bi-person-circle me-2"></i>
            {{ usuarioEmail }}
          </span>
          <button class="btn btn-outline-light" @click="cerrarSesion">
            <i class="bi bi-box-arrow-right me-2"></i>
            Salir
          </button>
        </div>
      </div>
    </nav>

    <!-- Contenido principal -->
    <div class="container py-5">
      <div class="row justify-content-center">
        <div class="col-lg-8">
          <!-- Buscador -->
          <div class="card shadow-sm mb-4">
            <div class="card-body">
              <h3 class="card-title fw-bold mb-3">
                <i class="bi bi-search me-2"></i>
                Buscar Pokémon
              </h3>
              <form @submit.prevent="buscarPokemon" class="d-flex gap-2">
                <input
                  v-model="busqueda"
                  type="text"
                  class="form-control form-control-lg"
                  placeholder="Ingresa el nombre del pokémon (ej: pikachu)"
                  :disabled="cargando" />
                <button type="submit" class="btn btn-primary btn-lg" :disabled="cargando">
                  <span v-if="cargando">
                    <span class="spinner-border spinner-border-sm"></span>
                  </span>
                  <span v-else>
                    <i class="bi bi-search"></i>
                  </span>
                </button>
              </form>
            </div>
          </div>

          <!-- Error -->
          <div v-if="error" class="alert alert-danger" role="alert">
            <i class="bi bi-exclamation-triangle-fill me-2"></i>
            {{ error }}
          </div>

          <!-- Información del Pokémon -->
          <div v-if="pokemon" class="card shadow-lg border-0">
            <div class="card-body p-4">
              <div class="text-center mb-4">
                <h2 class="fw-bold text-primary text-capitalize mb-3">
                  {{ pokemon.name }}
                </h2>
                <img :src="fotoPokemon" :alt="pokemon.name" class="pokemon-image" />
              </div>

              <div class="row">
                <!-- Habilidades -->
                <div class="col-md-6 mb-4">
                  <div class="info-section">
                    <h4 class="fw-bold mb-3">
                      <i class="bi bi-lightning-charge-fill text-warning me-2"></i>
                      Habilidades
                    </h4>
                    <ul class="list-group">
                      <li
                        v-for="habilidad in habilidades"
                        :key="habilidad"
                        class="list-group-item text-capitalize">
                        <i class="bi bi-star-fill text-warning me-2"></i>
                        {{ habilidad }}
                      </li>
                    </ul>
                  </div>
                </div>

                <!-- Movimientos -->
                <div class="col-md-6 mb-4">
                  <div class="info-section">
                    <h4 class="fw-bold mb-3">
                      <i class="bi bi-controller text-primary me-2"></i>
                      Movimientos (primeros 10)
                    </h4>
                    <ul class="list-group movimientos-list">
                      <li
                        v-for="movimiento in movimientos"
                        :key="movimiento"
                        class="list-group-item text-capitalize">
                        <i class="bi bi-arrow-right-circle-fill text-primary me-2"></i>
                        {{ movimiento }}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <!-- Estadísticas adicionales -->
              <div class="stats-section mt-4 p-3 bg-light rounded">
                <div class="row text-center">
                  <div class="col-4">
                    <div class="stat-item">
                      <i class="bi bi-hash fs-3 text-primary"></i>
                      <h5 class="fw-bold mb-0">{{ pokemon.id }}</h5>
                      <small class="text-muted">ID</small>
                    </div>
                  </div>
                  <div class="col-4">
                    <div class="stat-item">
                      <i class="bi bi-arrows-move fs-3 text-success"></i>
                      <h5 class="fw-bold mb-0">{{ pokemon.height / 10 }}m</h5>
                      <small class="text-muted">Altura</small>
                    </div>
                  </div>
                  <div class="col-4">
                    <div class="stat-item">
                      <i class="bi bi-speedometer fs-3 text-danger"></i>
                      <h5 class="fw-bold mb-0">{{ pokemon.weight / 10 }}kg</h5>
                      <small class="text-muted">Peso</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { signOut } from 'firebase/auth'
import { auth } from '../firebase'
import axios from 'axios'

const router = useRouter()

const pokemon = ref(null)
const busqueda = ref('')
const error = ref('')
const cargando = ref(false)
const usuarioEmail = ref(auth.currentUser?.email || 'Usuario')

// Computed property: Foto del pokémon
const fotoPokemon = computed(() => {
  return pokemon.value?.sprites?.other?.['official-artwork']?.front_default ||
         pokemon.value?.sprites?.front_default ||
         'https://via.placeholder.com/200?text=No+Image'
})

// Computed property: Habilidades
const habilidades = computed(() => {
  return pokemon.value?.abilities?.map(ability => ability.ability.name) || []
})

// Computed property: Movimientos (limitado a 10)
const movimientos = computed(() => {
  return pokemon.value?.moves?.slice(0, 10).map(move => move.move.name) || []
})

// Método para buscar pokémon en la API
const buscarPokemon = async () => {
  if (!busqueda.value.trim()) {
    error.value = 'Por favor ingresa el nombre de un pokémon'
    return
  }

  error.value = ''
  cargando.value = true

  try {
    const nombrePokemon = busqueda.value.toLowerCase().trim()
    const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${nombrePokemon}`)
    pokemon.value = response.data
    console.log('Pokémon encontrado:', response.data)
  } catch (err) {
    console.error('Error al buscar pokémon:', err)
    error.value = `No se encontró el pokémon "${busqueda.value}". Intenta con otro nombre.`
    pokemon.value = null
  } finally {
    cargando.value = false
  }
}

// Método para cargar pokémon automáticamente (equivalente a created)
const cargarPokemonInicial = async () => {
  busqueda.value = 'pikachu'
  await buscarPokemon()
}

// Hook onMounted (equivalente a created en Composition API)
onMounted(() => {
  cargarPokemonInicial()
})

// Cerrar sesión
const cerrarSesion = async () => {
  try {
    await signOut(auth)
    router.push('/login')
  } catch (err) {
    console.error('Error al cerrar sesión:', err)
  }
}
</script>

<style scoped>
.home-container {
  min-height: 100vh;
  background-color: #f8f9fa;
}

.pokemon-image {
  width: 250px;
  height: 250px;
  object-fit: contain;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
}

.info-section h4 {
  border-bottom: 2px solid #e9ecef;
  padding-bottom: 0.5rem;
}

.movimientos-list {
  max-height: 300px;
  overflow-y: auto;
}

.stats-section {
  border: 2px solid #e9ecef;
}

.stat-item {
  padding: 1rem;
}

.list-group-item {
  border: 1px solid #e9ecef;
  margin-bottom: 0.25rem;
  border-radius: 0.5rem;
}
</style>
