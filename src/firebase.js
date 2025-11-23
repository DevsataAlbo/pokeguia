import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'

// IMPORTANTE: Reemplazar con las credenciales de tu proyecto Firebase
// Para obtener estas credenciales:
// 1. Ve a https://console.firebase.google.com/
// 2. Crea un nuevo proyecto o selecciona uno existente
// 3. Ve a Configuración del proyecto > General
// 4. En "Tus apps", selecciona la app web
// 5. Copia la configuración de Firebase

const firebaseConfig = {
  apiKey: "AIzaSyDEXAMPLE-REEMPLAZAR-CON-TU-API-KEY",
  authDomain: "tu-proyecto.firebaseapp.com",
  projectId: "tu-proyecto-id",
  storageBucket: "tu-proyecto.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123def456"
}

// Inicializar Firebase
const app = initializeApp(firebaseConfig)

// Inicializar Firebase Authentication
const auth = getAuth(app)

export { auth }
