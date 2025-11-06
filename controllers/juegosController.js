const Game = require('../models/Game');

// Obtener todos los juegos
exports.getAllGames = async (req, res) => {
  try {
    const games = await Game.find().sort({ fechaCreacion: -1 });
    res.json(games);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener un juego por ID
exports.getGameById = async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);
    if (!game) {
      return res.status(404).json({ error: 'Juego no encontrado' });
    }
    res.json(game);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Crear un nuevo juego
exports.createGame = async (req, res) => {
  try {
    const game = new Game(req.body);
    const savedGame = await game.save();
    res.status(201).json(savedGame);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Actualizar un juego
exports.updateGame = async (req, res) => {
  try {
    const game = await Game.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!game) {
      return res.status(404).json({ error: 'Juego no encontrado' });
    }
    res.json(game);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Eliminar un juego
exports.deleteGame = async (req, res) => {
  try {
    const game = await Game.findByIdAndDelete(req.params.id);
    if (!game) {
      return res.status(404).json({ error: 'Juego no encontrado' });
    }
    res.json({ message: 'Juego eliminado correctamente', game });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

