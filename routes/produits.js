const express = require('express');
const router = express.Router();
const Produit = require('../models/produit');

// Ajouter un produit
router.post('/', async (req, res) => {
  const produit = new Produit(req.body);
  await produit.save();
  res.json(produit);
});

// Lister tous les produits
router.get('/', async (req, res) => {
  const produits = await Produit.find();
  res.json(produits);
});

// Modifier un produit
router.put('/:id', async (req, res) => {
  const produit = await Produit.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(produit);
});

// Supprimer un produit
router.delete('/:id', async (req, res) => {
  await Produit.findByIdAndDelete(req.params.id);
  res.json({ message: 'Produit supprimé avec succès' });
});

module.exports = router;