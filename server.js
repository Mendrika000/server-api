// server.js

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const movieRoutes = require('./routes/movieRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());

// URI de connexion à la base de données MongoDB
const dbURI = 'mongodb+srv://db_user:12white345@cluster0.h0d6edy.mongodb.net/gstream?retryWrites=true&w=majority&appName=Cluster0';

// Connexion à la base de données
mongoose.connect(dbURI)
  .then(() => console.log('Connexion à la base de données MongoDB réussie !'))
  .catch(err => {
    console.error('Erreur de connexion à la base de données :', err.message);
    process.exit(1);
  });

// Routes API
app.use('/api/movies', movieRoutes);
app.use('/api/users', userRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Serveur démarré sur le port ${PORT}`));