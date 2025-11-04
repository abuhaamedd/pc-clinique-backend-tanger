const express = require('express');
const router = express.Router();
const Client = require('../models/clients');

// ➕ Ajouter un client
router.post('/', async (req, res) => {
  try {
    const nouveauClient = new Client(req.body);
    const clientEnregistre = await nouveauClient.save();
    res.status(201).json(clientEnregistre);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 📋 Lister tous les clients
router.get('/', async (req, res) => {
  try {
    const clients = await Client.find();
    res.json(clients);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 🔍 Obtenir un client par ID
router.get('/:id', async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) return res.status(404).json({ message: 'Client non trouvé' });
    res.json(client);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 🔄 Modifier un client
router.put('/:id', async (req, res) => {
  try {
    const clientModifie = await Client.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!clientModifie) return res.status(404).json({ message: 'Client non trouvé' });
    res.json(clientModifie);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ❌ Supprimer un client
router.delete('/:id', async (req, res) => {
  try {
    const clientSupprime = await Client.findByIdAndDelete(req.params.id);
    if (!clientSupprime) return res.status(404).json({ message: 'Client non trouvé' });
    res.json({ message: 'Client supprimé avec succès' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;