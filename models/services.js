const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  description: { type: String },
  prix: { type: Number, required: true },
  duree: { type: Number }, // en minutes ou heures
  categorie: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Service', serviceSchema);