const mongoose = require('mongoose');

const voteSchema = new mongoose.Schema({
  pointId: { type: mongoose.Schema.Types.ObjectId, ref: 'Point' },
  personId: { type: mongoose.Schema.Types.ObjectId, ref: 'Person' },
  value: { type: String, enum: ['yes', 'no', 'abstention'] },
  date: Date
});

module.exports = mongoose.model('Vote', voteSchema);