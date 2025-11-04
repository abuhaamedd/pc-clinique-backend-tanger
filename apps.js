const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

// Chargement des variables d'environnement
dotenv.config();

// Initialisation de l'application
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Connexion à MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('✅ Connecté à MongoDB');

  // Test de lecture des services (optionnel)
  const Service = require('./models/services');
  Service.find().then(data => {
    console.log('Services en base :', data);
  });
})
.catch((err) => console.error('❌ Erreur de connexion MongoDB :', err));

// Routes
app.get('/', (req, res) => {
  res.send('Bienvenue sur Pc-Clinique-Boutique 🛠️');
});

const clientsRoutes = require('./routes/clients');
const produitsRoutes = require('./routes/produits');
const serviceRoutes = require('./routes/services');

app.use('/api/clients', clientsRoutes);
app.use('/api/produits', produitsRoutes);
app.use('/services', serviceRoutes);

// Lancement du serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur le port ${PORT}`);
});