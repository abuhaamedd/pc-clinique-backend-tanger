const mongoose = require('mongoose');

const produitSchema = new mongoose.Schema({
  nom: String,
  marque: String,
  categorie: String, // ex: "PC", "Smartphone", "Accessoire"
  prix: Number,
  enStock: Boolean,
  description: String,
  dateAjout: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Produit', produitSchema);