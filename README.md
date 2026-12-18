# MayaPlay

Aplicación web con juegos para que niñas y niños de 8 a 12 años aprendan lengua maya, cultura maya y cuidado del medio ambiente. Proyecto de estancia de investigación en el ITSSY (Oxkutzcab, Yucatán).

Hecha con React 19, Vite, Tailwind CSS 4, react-router-dom y Firebase (Auth y Firestore).

## Ejecutar

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # build de producción en dist/
npm run lint
npm test         # pruebas de la lógica y los datos (src/pruebas/)
```

## Despliegue

Netlify compila con `npm run build` y publica `dist/`. `public/_redirects` envía todas las rutas a `index.html`.

Para que el inicio de sesión funcione en un dominio nuevo, agrégalo en Firebase Console → Authentication → Settings → Authorized domains.
