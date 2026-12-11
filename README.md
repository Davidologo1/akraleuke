# Ákra Leuké · El Tossal de Manises

Web divulgativa de la tesis doctoral de Manuel H. Olcina Doménech,
*El Tossal de Manises – Ákra Leuké. Historiografía del yacimiento arqueológico y la etapa prerromana*
(MARQ, Serie Mayor 16, Alicante, 2024).

Publicada en Cloudflare Workers: **https://akraleuke.arqueo.workers.dev**

## Estructura

```
public/
  index.html      página única con nueve salas
  css/style.css   estilos
  js/data.js      TODOS los contenidos (textos, cronología, mapa, glosario, cuestionario)
  js/app.js       interacción
  img/            figuras de la obra (con su número de figura en data.js)
wrangler.jsonc    configuración del Worker (activos estáticos)
```

Para cambiar textos basta con editar `public/js/data.js` (y los párrafos fijos de `index.html`).

## Publicar

En el panel de Cloudflare: *Workers & Pages → Create → Import a repository* → `Davidologo1/akraleuke`.
Comando de despliegue: `npx wrangler deploy` (sin comando de build). Cada `git push` a `main` republica la web.

## Créditos

Confección de la web: David López Serrano (david.arqueoleg@gmail.com).
Imágenes: figuras de la obra citada © MARQ / Diputación de Alicante y autores respectivos, reproducidas con fines divulgativos y sin ánimo de lucro.
