# Sobres 2027

Un sobre metálico de cromos con consejos extrañamente específicos para 2027. Lo rasgas y te tocan tres de los 48.

**Pruébalo:** https://consejos-en-sobres.rolex-1d1.workers.dev

<a href="video/sobres.mp4"><img src="video/sobres.webp" width="320" alt="Vídeo: se rasga el sobre y salen tres cromos"></a>

[Ver el vídeo con sonido](video/sobres.mp4)

## De dónde salen los consejos

[@precisox los pidió en X](https://x.com/precisox/status/2132616874365952180) y la gente respondió. Cada cromo es una adaptación de una de esas respuestas y lleva el usuario de quien tuvo la idea.

## Cómo está hecho

HTML, CSS y JavaScript, sin dependencias ni compilación.

| Ruta | Qué contiene |
|---|---|
| `index.html` | Página y estilos |
| `app.js` | Apertura del sobre, sonido, álbum y compartir |
| `cromos.js` | Los 48 cromos: texto, autor, material y colores |
| `img/` | Imágenes del sobre y de los cromos |
| `video/` | El vídeo de presentación (no se sube con la web) |
| `c/` y `og/` | Página y vista previa de cada cromo al compartirlo |

## Ábrelo en tu ordenador

```bash
npx wrangler dev
```

## Publicarlo en Cloudflare

```bash
npx wrangler deploy
```

Si usas otra dirección, cámbiala en `index.html` y en los archivos de `c/`, o las vistas previas apuntarán a la original.

## Créditos

Hecho por [@x100rolex](https://x.com/x100rolex). Tipografía derivada de Mona Sans, con licencia SIL OFL 1.1 (`fonts/LICENCIA.txt`).
