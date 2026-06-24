
const express = require('express');
const app = express();
const moviesController = require('./controllers/moviesController');

app.get('/movies', moviesController.getAllMovies);

app.listen(3000, () => {
  console.log('Serveur démarré sur http://localhost:3000');
});

const express = require('express');
const app = express();

const movieRoutes = require('./routes/movieroute');

app.use('/', movieRoutes);

app.listen(3000, () => {
  console.log('Serveur démarré sur http://localhost:3000');
});
