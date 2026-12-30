# JsDev · José Daniel Sánchez

Portafolio personal construido con Next.js App Router, React, TypeScript y Tailwind CSS. La V2 conserva la inspiración del proyecto original de JavaScript Mastery y añade ilustraciones pixel art, una trayectoria interactiva y un fondo animado en Canvas.

## Desarrollo

Usa Node.js 24 y npm. Desde la raíz del repositorio, ejecuta lo siguiente.

```sh
npm ci
npm run dev -- --hostname 127.0.0.1
```

Abre [el portafolio local](http://127.0.0.1:3000). El botón junto a Contacto permite pausar las animaciones. La preferencia se guarda en el navegador y el sitio respeta la opción de movimiento reducido del sistema.

## Verificación y publicación

```sh
npm run lint
npm run typecheck
npm run build
```

La compilación genera el sitio estático en `out/`. Usa un servidor compatible con rutas sin extensión para previsualizar la exportación. En producción, configura `NEXT_PUBLIC_SITE_URL` con la URL pública completa para los metadatos sociales si no se proporciona `VERCEL_PROJECT_PRODUCTION_URL`.

## Contenido

- `constants/profile.ts` reúne cargos, formación y contacto. Cada entrada de la trayectoria enlaza a un identificador de `constants/projects.ts`.
- `constants/posts.ts` mantiene los artículos y sus rutas originales en `/blog/[slug]`.
- `public/v2/` contiene las imágenes WebP y el CV personal descargable. Al actualizar la experiencia, revisa también las cifras de `sections/Experience.tsx` y el PDF.
- `components/Sky.tsx` y `styles/motion.css` controlan el movimiento del fondo y las interacciones del puntero.
