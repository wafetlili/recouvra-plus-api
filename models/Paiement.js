const mongoose = require('mongoose');

const paiementSchema = new mongoose.Schema({
  facture: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Facture',
    required: true
  },
  montant: {
    type: Number,
    required: true
  },
  datePaiement: {
    type: Date,
    default: Date.now
  },
  modePaiement: {
    type: String,
    enum: ['especes', 'cheque', 'virement', 'carte']
  },
  enregistrePar: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
});

module.exports = mongoose.model('Paiement', paiementSchema);