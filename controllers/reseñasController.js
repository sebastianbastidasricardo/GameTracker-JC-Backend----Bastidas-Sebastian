const Review = require('../models/Review');
const Game = require('../models/Game');

// Obtener todas las reseñas
exports.getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find().populate('juegoId').sort({ fechaCreacion: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener reseñas de un juego específico
exports.getReviewsByGame = async (req, res) => {
  try {
    const reviews = await Review.find({ juegoId: req.params.juegoId })
      .populate('juegoId')
      .sort({ fechaCreacion: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener una reseña por ID
exports.getReviewById = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id).populate('juegoId');
    if (!review) {
      return res.status(404).json({ error: 'Reseña no encontrada' });
    }
    res.json(review);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Crear una nueva reseña
exports.createReview = async (req, res) => {
  try {
    // Verificar que el juego existe
    const game = await Game.findById(req.body.juegoId);
    if (!game) {
      return res.status(404).json({ error: 'Juego no encontrado' });
    }

    const review = new Review(req.body);
    const savedReview = await review.save();
    const populatedReview = await Review.findById(savedReview._id).populate('juegoId');
    res.status(201).json(populatedReview);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Actualizar una reseña
exports.updateReview = async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('juegoId');
    
    if (!review) {
      return res.status(404).json({ error: 'Reseña no encontrada' });
    }
    res.json(review);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Eliminar una reseña
exports.deleteReview = async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);
    if (!review) {
      return res.status(404).json({ error: 'Reseña no encontrada' });
    }
    res.json({ message: 'Reseña eliminada correctamente', review });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

