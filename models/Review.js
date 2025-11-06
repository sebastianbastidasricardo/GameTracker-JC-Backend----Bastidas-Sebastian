const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  juegoId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Game',
    required: [true, 'El ID del juego es obligatorio']
  },
  puntuacion: {
    type: Number,
    required: [true, 'La puntuación es obligatoria'],
    min: [1, 'La puntuación mínima es 1'],
    max: [5, 'La puntuación máxima es 5']
  },
  textoReseña: {
    type: String,
    required: [true, 'El texto de la reseña es obligatorio'],
    trim: true
  },
  horasJugadas: {
    type: Number,
    required: [true, 'Las horas jugadas son obligatorias'],
    min: [0, 'Las horas no pueden ser negativas']
  },
  dificultad: {
    type: String,
    enum: ['Fácil', 'Normal', 'Difícil'],
    default: 'Normal'
  },
  recomendaria: {
    type: Boolean,
    default: true
  },
  fechaCreacion: {
    type: Date,
    default: Date.now
  },
  fechaActualizacion: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Actualizar fechaActualizacion antes de guardar
reviewSchema.pre('save', function(next) {
  this.fechaActualizacion = Date.now();
  next();
});

module.exports = mongoose.model('Review', reviewSchema);

