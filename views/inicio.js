// Página principal: presenta la API y sus rutas
const rutas = [
  ['GET', '/api/health', 'Estado del servicio', true],
  ['GET', '/api/juegos', 'Todos los juegos', true],
  ['GET', '/api/juegos/:id', 'Un juego'],
  ['POST', '/api/juegos', 'Crear un juego'],
  ['PUT', '/api/juegos/:id', 'Actualizar un juego'],
  ['DELETE', '/api/juegos/:id', 'Eliminar un juego'],
  ['GET', '/api/reviews', 'Todas las reseñas', true],
  ['GET', '/api/reviews/juego/:juegoId', 'Reseñas de un juego'],
  ['GET', '/api/reviews/:id', 'Una reseña'],
  ['POST', '/api/reviews', 'Crear una reseña'],
  ['PUT', '/api/reviews/:id', 'Actualizar una reseña'],
  ['DELETE', '/api/reviews/:id', 'Eliminar una reseña']
];

const fila = ([metodo, ruta, texto, enlace]) => `
      <li>
        <b class="${metodo}">${metodo}</b>
        ${enlace ? `<a href="${ruta}">${ruta}</a>` : `<code>${ruta}</code>`}
        <span>${texto}</span>
      </li>`;

module.exports = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>GameTracker API</title>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@600;700&family=IBM+Plex+Sans:wght@400;500&display=swap">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #0c1517; color: #eef4f1; font: 16px/1.55 'IBM Plex Sans', 'Segoe UI', sans-serif; }
    main { max-width: 1100px; margin: 0 auto; padding: clamp(16px, 4vw, 48px); }
    header { background: #ff5a36; color: #190803; padding: clamp(24px, 5vw, 52px); margin-bottom: 32px;
      clip-path: polygon(0 0, calc(100% - 40px) 0, 100% 40px, 100% 100%, 0 100%); }
    h1 { font: 700 clamp(2.4rem, 7vw, 4.5rem)/1 'Chakra Petch', sans-serif; margin-bottom: 14px; }
    header p { max-width: 56ch; font-weight: 500; }
    header a { display: inline-block; margin-top: 24px; padding: 12px 22px; background: #190803; color: #fff;
      font: 600 1rem 'Chakra Petch', sans-serif; text-decoration: none; }
    ul { list-style: none; }
    li { display: grid; grid-template-columns: 84px minmax(0, 1.4fr) minmax(0, 1fr); gap: 4px 16px;
      padding: 13px 0; border-bottom: 1px solid #2b4045; align-items: center; }
    li b { font-family: 'Chakra Petch', sans-serif; }
    li a, code { font: 500 1rem Consolas, monospace; color: #eef4f1; overflow-wrap: anywhere; }
    li span { color: #9db0ae; }
    .GET { color: #5fd6ae; } .POST { color: #ff8a6b; } .PUT { color: #f2c14e; } .DELETE { color: #ff8a98; }
    @media (max-width: 600px) { li { grid-template-columns: 72px minmax(0, 1fr); } li span { grid-column: 2; } }
  </style>
</head>
<body>
  <main>
    <header>
      <h1>GameTracker API</h1>
      <p>API REST para gestionar una biblioteca personal de videojuegos y sus reseñas. Hecha con Node.js, Express y MongoDB.</p>
      <a href="https://game-tracker-jc-frotend-bastidas-se.vercel.app">Abrir la aplicación</a>
    </header>
    <ul>${rutas.map(fila).join('')}
    </ul>
  </main>
</body>
</html>`;
