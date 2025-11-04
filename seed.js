const mongoose = require('mongoose');
const Produit = require('./models/produits');

mongoose.connect('mongodb://localhost:27017/pcclinique', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const produits = [
  {
    nom: 'Dell XPS 13',
    marque: 'Dell',
    categorie: 'PC',
    prix: 12000,
    enStock: true,
    description: 'Ultrabook performant',
  },
  {
    nom: 'iPhone 14',
    marque: 'Apple',
    categorie: 'Smartphone',
    prix: 15000,
    enStock: true,
    description: 'Dernier modèle iOS',
  },
  {
    nom: 'Chargeur USB-C',
    marque: 'Samsung',
    categorie: 'Accessoire',
    prix: 250,
    enStock: false,
    description: 'Compatible multi-marques',
  },
];

async function seedDB() {
  await Produit.deleteMany({});
  await Produit.insertMany(produits);
  console.log('✅ Produits insérés avec succès');
  mongoose.connection.close();
}

seedDB();
await Service.deleteMany({});
await Service.insertMany([
  { nom: 'Réparation PC', description: 'Diagnostic et réparation complète', prix: 300 },
  { nom: 'Installation logiciel', description: 'Installation de Windows et logiciels de base', prix: 150 }
]);
console.log('✅ Services insérés avec succès');
