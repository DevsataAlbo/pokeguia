# Pokeguía - Buscador de Pokémon

## Configuración de Firebase

Antes de ejecutar el proyecto, debes configurar Firebase:

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Crea un nuevo proyecto o selecciona uno existente
3. Habilita Authentication > Sign-in method > Email/Password
4. Ve a Configuración del proyecto > General > Tus apps
5. Copia la configuración de Firebase
6. Reemplaza las credenciales en `src/firebase.js`

## Instalación

```bash
git clone https://github.com/DevsataAlbo/pokeguia.git
cd pokeguia
npm install
```

## Ejecutar

```bash
npm run dev
```

## Funcionalidades

- Autenticación con Firebase (Email/Password)
- Búsqueda de Pokémon mediante PokéAPI
- Visualización de foto, habilidades y movimientos
- Carga automática de Pikachu al iniciar
- Guards de navegación
- Computed properties para datos del Pokémon
