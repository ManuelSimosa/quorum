const mongoose = require('mongoose');

const houseSchema = new mongoose.Schema({
  numberHouse: String,
  description: String,
  persons: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Person' }],
  voter: { type: mongoose.Schema.Types.ObjectId, ref: 'Person' }
});

module.exports = mongoose.model('House', houseSchema);

