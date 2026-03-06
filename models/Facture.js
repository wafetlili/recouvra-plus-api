const mongoose = require('mongoose');

const factureSchema = new mongoose.Schema({
  client: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Client',
    required: true
  },
  numeroFacture: {
    type: String,
    required: true,
    unique: true
  },
  montant: {
    type: Number,
    required: true
  },
  dateEcheance: {
    type: Date,
    required: true
  },
  statut: {
    type: String,
    enum: ['impayee', 'payee', 'partiellement_payee', 'en_retard'],
    default: 'impayee'
  },
  description: {
    type: String
  },
  dateCreation: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Facture', factureSchema);