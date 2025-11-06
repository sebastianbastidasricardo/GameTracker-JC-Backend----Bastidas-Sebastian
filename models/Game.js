const mongoose = require('mongoose');

const gameSchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: [true, 'El título es obligatorio'],
    trim: true
  },
  genero: {
    type: String,
    required: [true, 'El género es obligatorio'],
    trim: true
  },
  plataforma: {
    type: String,
    required: [true, 'La plataforma es obligatoria'],
    trim: true
  },
  añoLanzamiento: {
    type: Number,
    required: [true, 'El año de lanzamiento es obligatorio'],
    min: [1970, 'El año debe ser válido'],
    max: [new Date().getFullYear() + 1, 'El año no puede ser futuro']
  },
  desarrollador: {
    type: String,
    required: [true, 'El desarrollador es obligatorio'],
    trim: true
  },
  imagenPortada: {
    type: String,
    default: 'https://via.placeholder.com/300x400?text=No+Image'
  },
  descripcion: {
    type: String,
    default: ''
  },
  completado: {
    type: Boolean,
    default: false
  },
  fechaCreacion: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Game', gameSchema);

