const express = require('express');
const router = express.Router();
const reseñasController = require('../controllers/reseñasController');

// GET /api/reseñas - Obtener todas tus reseñas
router.get('/', reseñasController.getAllReviews);

// GET /api/reseñas/juego/:juegoId - Reseñas de un juego específico
router.get('/juego/:juegoId', reseñasController.getReviewsByGame);

// GET /api/reseñas/:id - Obtener una reseña específica
router.get('/:id', reseñasController.getReviewById);

// POST /api/reseñas - Escribir nueva reseña
router.post('/', reseñasController.createReview);

// PUT /api/reseñas/:id - Actualizar reseña existente
router.put('/:id', reseñasController.updateReview);

// DELETE /api/reseñas/:id - Eliminar reseña
router.delete('/:id', reseñasController.deleteReview);

module.exports = router;

