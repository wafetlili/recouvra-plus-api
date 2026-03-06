const mongoose = require('mongoose');

const actionSchema = new mongoose.Schema({
  facture: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Facture',
    required: true
  },
  typeAction: {
    type: String,
    enum: ['email', 'appel', 'rencontre', 'avis_legal'],
    required: true
  },
  dateAction: {
    type: Date,
    default: Date.now
  },
  notes: {
    type: String
  },
  effectuePar: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  statut: {
    type: String,
    enum: ['planifie', 'termine', 'annule'],
    default: 'planifie'
  }
});

module.exports = mongoose.model('ActionRecouvrement', actionSchema);