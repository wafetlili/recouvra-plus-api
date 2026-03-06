// import des packages
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

// configuration
dotenv.config();
const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// connexion à mongodb
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connecté à MongoDB'))
  .catch(err => console.log('Erreur de connexion', err));

// routes temporaires pour tester
app.get('/', (req, res) => {
  res.send('API fonctionne');
});

// import des routes (on va les créer après)
const authRoutes = require('./routes/auth.routes');
const clientRoutes = require('./routes/client.routes');
const factureRoutes = require('./routes/facture.routes');
const paiementRoutes = require('./routes/paiement.routes');
const actionRoutes = require('./routes/action.routes');

// utilisation des routes
app.use('/api/auth', authRoutes);
app.use('/api/clients', clientRoutes);
app.use('/api/factures', factureRoutes);
app.use('/api/paiements', paiementRoutes);
app.use('/api/actions', actionRoutes);

// lancement du serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});