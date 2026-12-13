# GameTracker Backend API

API RESTful para la gestión de biblioteca personal de videojuegos.

## 🌐 Demo

- **API:** [game-tracker-jc-backend-bastidas-se.vercel.app](https://game-tracker-jc-backend-bastidas-se.vercel.app)
- **Aplicación:** [game-tracker-jc-frotend-bastidas-se.vercel.app](https://game-tracker-jc-frotend-bastidas-se.vercel.app)
- **Repositorio del frontend:** [GameTracker Frontend](https://github.com/sebastianbastidasricardo/GameTracker-JC-Frotend---Bastidas-Sebastian)

## 📸 Captura

![Página principal de la API](docs/api.png)

## 🚀 Instalación

```bash
npm install
```

## ⚙️ Configuración

Crea un archivo `.env` con las siguientes variables:

```
PORT=5000
MONGODB_URI=mongodb+srv://<usuario>:<clave>@<cluster>.mongodb.net/<base>
CORS_ORIGIN=http://localhost:3000
```

## 🏃 Ejecutar

```bash
# Desarrollo
npm run dev

# Producción
npm start
```

## 📡 Endpoints

### Estado
- `GET /api/health` - Comprobar que la API está activa

### Juegos
- `GET /api/juegos` - Obtener todos los juegos
- `GET /api/juegos/:id` - Obtener un juego específico
- `POST /api/juegos` - Crear nuevo juego
- `PUT /api/juegos/:id` - Actualizar juego
- `DELETE /api/juegos/:id` - Eliminar juego

### Reseñas
- `GET /api/reviews` - Obtener todas las reseñas
- `GET /api/reviews/juego/:juegoId` - Reseñas de un juego
- `GET /api/reviews/:id` - Obtener reseña específica
- `POST /api/reviews` - Crear nueva reseña
- `PUT /api/reviews/:id` - Actualizar reseña
- `DELETE /api/reviews/:id` - Eliminar reseña

## 🛠️ Tecnologías

- Node.js
- Express
- MongoDB (Mongoose)
- CORS

