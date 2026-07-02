const mongoose = require('mongoose');
const { personTypes } = require('../types');

const personSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String, // Solo si no usas Firebase Auth completamente
  role: { type: String, enum: personTypes, required: true },
  numberHouse: { type: mongoose.Schema.Types.String, ref: 'House' },
  firebaseUid: String,
  isVoter: Boolean
});

module.exports = mongoose.model('Person', personSchema);
