const mongoose = require('mongoose');

const meetingSchema = new mongoose.Schema({
  date: Date,
  schedule: String,
  points: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Point' }]
});

module.exports = mongoose.model('Meeting', meetingSchema);

