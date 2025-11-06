# GameTracker Backend API

API RESTful para la gestión de biblioteca personal de videojuegos.

## 🚀 Instalación

```bash
npm install
```

## ⚙️ Configuración

Crea un archivo `.env` con las siguientes variables:

```
PORT=5000
MONGODB_URI=mongodb+srv://jacobogarcesoquendo:aFJzVMGN3o7fA38A@cluster0.mqwbn.mongodb.net/sebastianbastidasricardo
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

### Juegos
- `GET /api/juegos` - Obtener todos los juegos
- `GET /api/juegos/:id` - Obtener un juego específico
- `POST /api/juegos` - Crear nuevo juego
- `PUT /api/juegos/:id` - Actualizar juego
- `DELETE /api/juegos/:id` - Eliminar juego

### Reseñas
- `GET /api/reseñas` - Obtener todas las reseñas
- `GET /api/reseñas/juego/:juegoId` - Reseñas de un juego
- `GET /api/reseñas/:id` - Obtener reseña específica
- `POST /api/reseñas` - Crear nueva reseña
- `PUT /api/reseñas/:id` - Actualizar reseña
- `DELETE /api/reseñas/:id` - Eliminar reseña

## 🛠️ Tecnologías

- Node.js
- Express
- MongoDB (Mongoose)
- CORS

