const mongoose = require('mongoose');

const pointSchema = new mongoose.Schema({
  title: String,
  description: String,
  votes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Vote' }],
  meetingId: { type: mongoose.Schema.Types.ObjectId, ref: 'Meeting' }
}
);

module.exports = mongoose.model('Point', pointSchema);