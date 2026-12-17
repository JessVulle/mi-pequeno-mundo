# Mi pequeño mundo

https://mi-pequeno-mundo.vercel.app

Portafolio interactivo de Jessica (Dev + QA) con forma de videojuego: seis mundos que se recorren como una aventura, con un avatar animado, un gatito pixel art que acompaña en todas las pantallas y objetos con los que se puede interactuar.

| # | Mundo | Estilo | Interacciones |
|---|-------|--------|---------------|
| 1 | Bienvenida | Plataformas 8 bits | Monedas recogibles, bloques estrella, PRESS START |
| 2 | Sobre mí | Noche morada con luna y luciérnagas | Parallax con el puntero, cuadro de diálogo progresivo |
| 3 | Proyectos | Cielo azul y colinas | Tarjetas de nivel que abren una ventana con detalle |
| 4 | Habilidades | Biblioteca mágica RPG | Libros de hechizos que resaltan cada categoría |
| 5 | Mis gustos | Cerezos y pétalos | Cada tarjeta tiene su animación y reacción del avatar |
| 6 | Despedida | Noche estrellada con pinceladas | Enlaces y botón para jugar de nuevo |

## Tecnologías

- React 19 + TypeScript (modo estricto) + Vite 8
- GSAP 3 y `@gsap/react` (`useGSAP`) para animaciones y transiciones
- CSS puro para estilos y bucles ambientales
- SVG para todos los gráficos (avatar por capas, gatito y escenarios)
- Web Audio API para todos los sonidos (se sintetizan, no hay archivos de audio)
- oxlint como linter (ya venía con la plantilla de Vite y cubre las reglas de ESLint para React y TypeScript) y Prettier para el formato

## Instalación

Requiere Node.js 20.19+ o 22.12+ (probado con Node 24).

```bash
npm install
npm run dev
```

## Comandos

| Comando | Qué hace |
|---------|----------|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Comprueba tipos y genera `dist/` |
| `npm run preview` | Sirve la build de producción |
| `npm run typecheck` | Solo TypeScript |
| `npm run lint` | oxlint |
| `npm run format` / `format:check` | Prettier |

## Estructura

```
src/
├── animations/   character.ts (poses, parpadeo, respiración), particles.ts, parallax.ts, transitions.ts
├── components/   Avatar, Cat, PixelArt, Navigation, ProgressBar, SoundControl,
│                 DialogueBox, ParticleField, ProjectModal
├── data/         profile.ts, projects.ts, skills.ts, interests.ts, dialogues.ts
├── hooks/        useNavigation, useSwipeNavigation, useSound, useReducedMotion
├── scenes/       WelcomeScene, AboutScene, ProjectsScene, SkillsScene, InterestsScene, EndingScene
├── styles/       tokens.css, global.css, animations.css, app.css
├── types/        tipos compartidos
├── utils/        audio.ts (motor de sonido)
├── App.tsx       escenas diferidas, transición iris y navegación
└── main.tsx
```

Cada escena se divide en capas: fondo (1) y ambiente (2) fijos detrás; personajes (3), objetos interactivos (4) e interfaz (5) dentro de un contenedor con desplazamiento propio, para que el contenido largo se pueda recorrer en pantallas pequeñas.

## Editar el contenido

Todo el texto está en `src/data/`; no hace falta tocar las animaciones.

- **Perfil y enlaces**: `profile.ts`. El único enlace es el perfil de GitHub del repositorio. Agrega LinkedIn, correo o CV en `links` cuando quieras publicarlos.
- **Proyectos**: `projects.ts`. `role` (mi participación), `value` (valor aportado) y `links` (repositorio, demo) son opcionales y la ventana los oculta si están vacíos. Por ahora solo OfficeCore CR tiene `role`. Ninguno tiene `value` ni enlaces, porque no se dio esa información.
- **Habilidades**, **gustos**, **frases del gatito y del avatar**: `skills.ts`, `interests.ts`, `dialogues.ts`.

## Navegación y accesibilidad

- Botones de flecha, barra de progreso con un botón por mundo, flechas del teclado y deslizamiento horizontal en pantallas táctiles.
- La ventana de proyecto usa `<dialog>` nativo: atrapa el foco, se cierra con Escape y devuelve el foco al cerrar.
- Con `prefers-reduced-motion` se apagan los bucles y el parallax, la transición pasa a ser un fundido corto y todo el contenido se ve desde el principio.
- El sonido empieza apagado. El botón de altavoz lo activa y muestra un control de volumen.

## Sustituir los gráficos

No había ilustraciones separadas, así que **todos los gráficos actuales son provisionales y están hechos en SVG**:

| Recurso | Dónde | Cómo sustituirlo |
|---------|-------|------------------|
| Avatar | `components/Avatar/Avatar.tsx` | Cada capa tiene su clase (`av-hair-back`, `av-torso`, `av-arm-l`, `av-fore-r`, `av-eyes-open`, `av-eyes-closed`, `av-mouth`, `av-hair-front`…). Reemplaza el contenido de cada `<g>` por un `<image href=…>` PNG/WebP con fondo transparente, del mismo tamaño en el viewBox `-10 0 220 440`, y las animaciones seguirán funcionando. Los puntos de giro están en `animations/character.ts` (`PIVOTS`). |
| Gatito | `components/Cat/Cat.tsx` | Mapas de píxeles en texto (`body`, `tail`, `blink`). Edita los caracteres o cambia la paleta. |
| Escenarios | `scenes/*/…tsx` (capas `layer--bg` y `layer--ambient`) | Sustituye los SVG de fondo por `<img>` WebP. Conserva los atributos `data-depth` para el parallax. |

Recomendación para la versión final: ilustrar el avatar con capas independientes, al estilo de la animación tradicional, y exportarlas en WebP o PNG transparente a 2x.

## Sonido

`src/utils/audio.ts` sintetiza la música de cada mundo (una frase pentatónica corta), las monedas, los clics, el maullido, los destellos y el barrido de las transiciones. Para usar archivos, guárdalos en `public/sounds/` y reproduce `new Audio('/sounds/…')` dentro de `sfx`. Usa solo audio propio, de dominio público o con licencia compatible.

## Desplegar en Vercel

1. Sube el repositorio a GitHub.
2. En Vercel, elige **Add New → Project** e importa el repositorio.
3. Vercel detecta Vite: build `npm run build`, salida `dist`. No necesita variables de entorno.
4. Pulsa **Deploy**. Cada push a `main` vuelve a desplegar.

Desde la terminal: `npx vercel` (vista previa) y `npx vercel --prod`.
