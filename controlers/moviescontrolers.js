

const movies = require('../models/moviesmodel');

function getAllMovies(req, res) {
  res.json(movies);
}

module.exports = {
  getAllMovies
};
