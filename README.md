# TravelBol - SEO

Proyecto académico de Mateo Alejandro Cossio Herrera. Basado en el código fuente del ejercicio.

## Ejecutar en local

```bash
npm install
npm run dev
```

Para comprobar producción: `npm run build` y `npm run preview`.

## Desplegar en Vercel

Sube la carpeta de este proyecto a un repositorio de GitHub. En Vercel selecciona **Add New > Project**, importa el repositorio, elige framework **Vite**, comando de build `npm run build` y directorio de salida `dist`. Haz clic en **Deploy**. El archivo `vercel.json` mantiene funcionando las rutas al recargar.

Después de obtener la dirección pública, comprueba las rutas `/`, `/destino` y `/promociones` y ejecuta Lighthouse en modo móvil y escritorio. Las puntuaciones dependen también del dispositivo, red y servidor; no se garantizan valores específicos.

La aplicación es una SPA. Helmet modifica títulos y etiquetas por ruta cuando se ejecuta JavaScript. Para previsualizaciones sociales y rastreadores que no ejecutan JavaScript, un proyecto real requeriría prerenderizado o renderizado en servidor y una URL definitiva para cada ruta.
