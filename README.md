# TaskPlanner Pro - Planificador Inteligente de Proyectos

**Aplicación SPA profesional para planificación y seguimiento de proyectos personales y académicos**

Desarrollado como proyecto final del Máster en Desarrollo de Aplicaciones y Servicios Web de la Universidad de Alicante.

## 📋 Descripción del Proyecto

TaskPlanner Pro es una aplicación web moderna para la gestión de proyectos con características avanzadas que incluyen:

- **Autenticación segura** con Firebase Authentication
- **Gestión de proyectos** con CRUD completo (no básico)
- **Búsqueda y filtrado** avanzado
- **Visualización de progreso** de proyectos
- **Dashboard estadístico** con resumen de proyectos
- **Internacionalización** completa (ES/EN)
- **Interfaz moderna** con Material UI
- **Gestión de estado global** con Redux Toolkit
- **Pruebas unitarias** con cobertura
- **Manejo de errores** robusto con ErrorBoundary
- **Logging estructurado** para debugging
- **Lazy loading** para optimización de rendimiento
- **Despliegue en producción** en Vercel

## 🛠️ Stack Tecnológico

### Frontend

- **React 19** con Vite
- **React Router v6** para enrutamiento
- **Redux Toolkit** para gestión global de estado
- **Material UI** para componentes profesionales
- **React Hook Form** para formularios
- **i18next** para internacionalización
- **Jest + React Testing Library** para testing

### Backend

- **Firebase Authentication** para autenticación
- **Firebase Firestore** para base de datos NoSQL

### DevOps

- **Vercel** para despliegue en producción
- **GitHub** para versionado de código

## 🚀 Inicio Rápido

### Prerrequisitos

- Node.js 18+ y npm

### Instalación

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/taskplanner-pro.git
cd taskplanner-pro

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env.local
# Editar .env.local con tus credenciales de Firebase

# 4. Iniciar servidor de desarrollo
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## 📖 Uso

### Registro e Inicio de Sesión

1. Ir a `/register` para crear una nueva cuenta
2. Usar `/login` para iniciar sesión

### Gestión de Proyectos

1. **Dashboard**: Ver resumen de proyectos y estadísticas
2. **Crear Proyecto**: Botón "Crear Proyecto" en el dashboard
3. **Editar Proyecto**: Hacer clic en un proyecto existente
4. **Eliminar Proyecto**: Opción en el menú del proyecto
5. **Buscar/Filtrar**: Usar barra de búsqueda y filtros

## 📁 Estructura de Carpetas

```
src/
├── features/
│   ├── auth/              # Módulo de autenticación
│   │   ├── components/
│   │   ├── pages/         # Login, Register
│   │   ├── services/      # Firebase auth service
│   │   └── slices/        # Redux slices
│   ├── projects/          # Módulo de proyectos
│   │   ├── components/
│   │   ├── pages/         # Dashboard
│   │   ├── services/      # Firestore operations
│   │   └── slices/        # Redux slices
│   └── stats/             # Módulo de estadísticas
├── routes/                # Configuración de rutas
├── store/                 # Configuración de Redux
├── i18n/                  # Internacionalización (ES/EN)
├── utils/                 # Utilidades y helpers
│   └── logger.js          # Sistema de logging
├── components/            # Componentes globales
│   └── ErrorBoundary.jsx
├── styles/                # Estilos globales
├── config/                # Configuración (Firebase)
└── __tests__/             # Pruebas unitarias
```

## ✅ Cobertura de Puntos de Entrega

### ✓ Enrutado

- React Router v6 con rutas protegidas

### ✓ Autenticación

- Zona pública (Login, Register)
- Zona privada protegida con ProtectedRoute
- Firebase Authentication

### ✓ Formularios

- React Hook Form con validación
- Login y Register forms

### ✓ CRUD

- Create: Crear nuevos proyectos
- Read: Listar proyectos en tiempo real
- Update: Editar proyectos existentes
- Delete: Eliminar proyectos con confirmación
- Búsqueda y filtrado avanzado

### ✓ Carga Diferida

- React.lazy() con Suspense
- Code splitting automático con Vite

### ✓ Pruebas Unitarias

- Jest + React Testing Library
- Tests para ProtectedRoute
- Tests para projectsSlice
- Tests para logger utility
- Ejecución: `npm run test`

### ✓ Logging Estructurado

- Logger utility con niveles (INFO, ERROR, WARN, DEBUG)
- Logging en operaciones críticas
- Timestamps y contexto en cada log

### ✓ Tratamiento de Errores

- ErrorBoundary para errores de React
- Try/catch en operaciones async
- Mensajes de error visibles en UI
- Estados de error en Redux

### ✓ Redux Toolkit

- Configuración centralizada de estado
- Slices para auth, projects, stats
- Middleware personalizado
- Serializable check configurado

### ✓ Framework UI

- Material UI componentes profesionales
- Diseño responsivo
- Temas personalizados

### ✓ i18n

- Soporte completo español/inglés
- Selector de idioma en navbar
- Almacenamiento de preferencia en localStorage

### ✓ Complejidad y Acabado

- Interfaz profesional y moderna
- Estadísticas en dashboard
- Visualización de progreso
- Diseño responsivo para móvil/tablet/desktop

## 🧪 Testing

```bash
# Ejecutar todos los tests
npm run test

# Modo watch
npm run test:watch

# Reporte de cobertura
npm run test:coverage
```

## 📝 Variables de Entorno

Crear archivo `.env.local` con tus credenciales de Firebase:

```
REACT_APP_FIREBASE_API_KEY=your_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_domain
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_bucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_id
REACT_APP_FIREBASE_APP_ID=your_app_id
```

## 🚢 Despliegue en Vercel

```bash
# 1. Conectar a GitHub
git push origin main

# 2. En Vercel Dashboard
# - Importar proyecto desde GitHub
# - Configurar variables de entorno
# - Deploy automático

# 3. URL en producción
https://taskplanner-pro.vercel.app
```

## 👤 Autor

**Jeisson Stiv Gomez Cortes**

- Master en Desarrollo de Aplicaciones y Servicios Web
- Universidad de Alicante (UA)

## 👨‍🏫 Docentes

- David Rizo Valero
- Marina Maciá Ferrández

---

**Proyecto Final - Máster Universitario en Desarrollo de Aplicaciones y Servicios Web**
**Universidad de Alicante, 2025**

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
