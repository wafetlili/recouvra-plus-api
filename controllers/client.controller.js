const Client = require('../models/Client');

// obtenir tous les clients
exports.getClients = async (req, res) => {
  try {
    const clients = await Client.find().sort({ dateAjout: -1 });
    res.json(clients);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// obtenir un client par id
exports.getClient = async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) {
      return res.status(404).json({ message: 'Client non trouvé' });
    }
    res.json(client);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// créer un client
exports.creerClient = async (req, res) => {
  try {
    const { nom, email, telephone, adresse, entreprise, siret } = req.body;

    // vérifications simples
    if (!nom) {
      return res.status(400).json({ message: 'Le nom est obligatoire' });
    }

    const client = new Client({
      nom,
      email,
      telephone,
      adresse,
      entreprise,
      siret
    });

    await client.save();
    res.status(201).json(client);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// modifier un client
exports.modifierClient = async (req, res) => {
  try {
    const { nom, email, telephone, adresse, entreprise, siret } = req.body;

    // construire objet avec les champs modifiés
    const champs = {};
    if (nom) champs.nom = nom;
    if (email) champs.email = email;
    if (telephone) champs.telephone = telephone;
    if (adresse) champs.adresse = adresse;
    if (entreprise) champs.entreprise = entreprise;
    if (siret) champs.siret = siret;

    let client = await Client.findById(req.params.id);
    if (!client) {
      return res.status(404).json({ message: 'Client non trouvé' });
    }

    client = await Client.findByIdAndUpdate(
      req.params.id,
      { $set: champs },
      { new: true }
    );

    res.json(client);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// supprimer un client
exports.supprimerClient = async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) {
      return res.status(404).json({ message: 'Client non trouvé' });
    }

    await Client.findByIdAndRemove(req.params.id);
    res.json({ message: 'Client supprimé' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};