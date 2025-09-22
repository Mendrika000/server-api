// server.js ou un fichier de connexion séparé

const mongoose = require('mongoose');

// Remplacez cette chaîne par l'URI de votre base de données MongoDB Atlas
const dbURI = 'mongodb+srv://<votre_nom_utilisateur>:<votre_mot_de_passe>@<votre_cluster>.mongodb.net/<votre_nom_de_base_de_donnees>?retryWrites=true&w=majority';

const connectDB = async () => {
  try {
    await mongoose.connect(dbURI);
    console.log('Connexion à la base de données MongoDB réussie !');
  } catch (err) {
    console.error('Erreur de connexion à la base de données :', err.message);
    // Quittez le processus en cas d'erreur fatale
    process.exit(1); 
  }
};

module.exports = connectDB;