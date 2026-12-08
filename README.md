# Óscar Muñoz — Sitio de autor · Author website

**ES** · Sitio editorial en español para el escritor, articulista y promotor cultural **Óscar Muñoz** (Mérida, Yucatán). Centraliza su obra publicada en *Soma · Yucatán Cultura* y *La Jornada Maya* en un archivo con búsqueda y filtros.

**EN** · Spanish-language editorial website for writer and columnist Óscar Muñoz. It brings his published work from two publications into one searchable archive.

🔗 **Sitio en vivo / Live:** https://oscar-munoz-website.vercel.app

## Qué incluye · Features

- **Inicio (`/`)** — portada, artículos destacados, entradas temáticas y llamada a talleres y charlas.
- **Archivo (`/archivo`)** — 225 artículos (91 Soma, 134 La Jornada Maya) con búsqueda sin distinguir acentos, filtros por publicación, año y tema, resúmenes y paginación.
- **Lectura en el sitio** — archivo de lectura de La Jornada Maya (`/jornada-maya`) y `/entrevistas`.
- **Trayectoria (`/trayectoria`)** — biografía, formación, premios y trabajo cultural.
- **Contacto (`/contacto`)** — selector de consulta (taller, conferencia, colaboración) que genera un borrador `mailto:`.
- Sitio 100 % estático, imágenes en WebP, cabeceras de seguridad (`vercel.json`, `public/_headers`) y enlaces externos con `rel="noopener noreferrer"`.

## Stack

Astro 5 · Tailwind CSS 4 · TypeScript (estricto) · Vitest · desplegado en Vercel.

## Comandos · Commands

```bash
npm install     # instalar dependencias
npm run dev     # servidor local en http://localhost:4321
npm run check   # Astro + TypeScript strict
npm test        # Vitest: datos y salida del build
npm run build   # sitio estático en dist/
```

## Estructura · Structure

```
src/data/     site.ts y los JSON de artículos (metadatos y resúmenes)
src/pages/    rutas del sitio
tests/        pruebas del dataset y de la salida del build
public/       imágenes y cabeceras
```

## Contenido · Content

Los artículos pertenecen a su autor y a las publicaciones donde aparecieron. El archivo guarda metadatos, resumen y enlace a la fuente.
