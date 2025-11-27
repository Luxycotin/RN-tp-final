# PhotoRemember - TP Final React Native

Aplicación móvil desarrollada para la materia de **React Native** en mi instituto. Permite crear, editar y eliminar notas con foto usando la cámara del dispositivo, guardando todo localmente.

## Descripción

PhotoRemember es una app hecha con **Expo** y **TypeScript** que organiza recordatorios visuales:

- Captura fotos con la cámara y asígnales un título y descripción.
- Lista de notas con animaciones y vista previa de la imagen.
- Edición y eliminación con confirmaciones.
- Persistencia local con `AsyncStorage` para conservar las notas entre sesiones.
- UI con gradientes y navegación por pilas usando `expo-router`.

## Requisitos Previos

- **Node.js** 18 o superior
- **npm** (o **yarn/pnpm**) 
- **Git**
- **Expo Go** en tu dispositivo o un emulador Android/iOS configurado

Verifica versiones:

```bash
node --version
npm --version
git --version
```

## Instalación

1) Clona el repositorio:
```bash
git clone https://github.com/Luxycotin/RN-final-tp.git
```

2) Entra al proyecto:
```bash
cd RN-final-tp
```

3) Instala dependencias:
```bash
npm install
```

## Scripts Disponibles

- `npm start`: Arranca el bundler de Expo (elige web, Android o iOS).
- `npm run android`: Compila y ejecuta en un emulador/dispositivo Android.
- `npm run ios`: Compila y ejecuta en iOS (requiere macOS).
- `npm run web`: Versión web con Expo.

## Uso del Proyecto

1) Ejecuta `npm start` y escanea el QR con Expo Go o lanza el emulador.
2) Desde la pantalla principal crea una nota con el botón **+**.
3) Toma una foto, completa título y descripción, y guarda.
4) Toca una tarjeta para ver detalles; desde ahí puedes **Editar** o **Eliminar**.

## Estructura del Proyecto

```
app/
├── _layout.tsx          # Navegación con expo-router y Stack
├── index.tsx            # Lista de notas y acceso al flujo de creación
├── create.tsx           # Alta de nota con cámara
├── edit/[id].tsx        # Edición de nota existente
└── note/[id].tsx        # Detalle y acciones de una nota
components/
├── ThemedBackground.tsx # Gradiente de fondo reutilizable
└── (hooks y UI base de Expo template)
context/
└── NotesContext.tsx     # Estado global, persistencia en AsyncStorage
assets/                  # Íconos, fuentes y splash de Expo
```

## Tecnologías Destacadas

- **React Native 0.81** y **Expo 54**
- **TypeScript 5.9** con rutas tipadas de `expo-router`
- **AsyncStorage** para persistencia
- **expo-camera** para captura de imágenes
- **react-native-reanimated** para animaciones en listas
- **expo-linear-gradient** para el tema visual

## Configuración de TypeScript

- `target`: ES2020  
- `strict`: true  
- `baseUrl` con alias `@` hacia `./` (rutas limpias)  
- Soporte de rutas tipadas (`experiments.typedRoutes`) habilitado en `app.json`

## Autor

Luxycotin — Proyecto académico de mi instituto (uso educativo).
