 const express = require('express');
const app = express();

// Import des middlewares
const logger      = require('./middleware/logger');
const checkToken  = require('./middleware/checkToken');
const isAdmin     = require('./middleware/isAdmin');
const rateLimiter = require('./middleware/rateLimiter');
const analyzer    = require('./middleware/analyzer');

// Parser le body JSON
app.use(express.json());

// Protection globale contre le spam
app.use(rateLimiter);

// Route publique — Exercice 1 (logger)
app.get('/courses', logger, (req, res) => {
  res.send('Liste des cours StudentHub');
});

// Route admin — Exercice 2
app.get('/admin', isAdmin, (req, res) => {
  res.send('Bienvenue Admin');
});

// Route profil — Exercice 3
app.get('/profile', checkToken, (req, res) => {
  res.send('Profil étudiant — accès autorisé');
});

// Route analyse — Exercice 5
app.post('/courses', analyzer, (req, res) => {
  res.send('Cours créé !');
});

// Route ultra sécurisée — Bonus
app.get('/dashboard', logger, checkToken, isAdmin, (req, res) => {
  res.send('Dashboard sécurisé');
});

// Démarrer le serveur
app.listen(3000, () => {
  console.log('StudentHub démarré sur http://localhost:3000');
});
