const mongoose = require('mongoose');

const clientSchema = new mongoose.Schema({
  nom: {
    type: String,
    required: true
  },
  email: {
    type: String
  },
  telephone: {
    type: String
  },
  adresse: {
    type: String
  },
  entreprise: {
    type: String
  },
  siret: {
    type: String
  },
  dateAjout: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Client', clientSchema);