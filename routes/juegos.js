const express = require('express');
const router = express.Router();
const juegosController = require('../controllers/juegosController');

// GET /api/juegos - Obtener todos los juegos
router.get('/', juegosController.getAllGames);

// GET /api/juegos/:id - Obtener un juego específico
router.get('/:id', juegosController.getGameById);

// POST /api/juegos - Agregar juego a tu colección
router.post('/', juegosController.createGame);

// PUT /api/juegos/:id - Actualizar información del juego
router.put('/:id', juegosController.updateGame);

// DELETE /api/juegos/:id - Remover juego de tu biblioteca
router.delete('/:id', juegosController.deleteGame);

module.exports = router;

