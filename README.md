# Portafolio · Alan Vargas

Sitio personal publicado en **https://alisvaz.github.io/portafolioapp/**

Hecho con React, Tailwind CSS y Vite. Se publica solo en GitHub Pages cada vez que se sube un cambio a `main` (ver `.github/workflows/publicar-sitio.yml`).

## Editar el contenido

Cada sección tiene sus datos al inicio de su archivo, en `src/components/blocks/`:

| Sección | Archivo |
|---|---|
| Sobre mí | `AboutMe.jsx` |
| Habilidades | `Skills.jsx` |
| Idiomas | `Languages.jsx` |
| Experiencia | `Experience.jsx` |
| Proyectos | `Projects.jsx` |
| Educación | `Education.jsx` |
| Certificaciones y cursos | `Certifications.jsx` |
| Nombre y contacto | `src/components/Header.jsx` |

La imagen que aparece al compartir el enlace está en `public/og.png`.

## Probar en tu computadora

```bash
npm install
npm run dev
```
