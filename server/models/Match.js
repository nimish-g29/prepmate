// Match.js
const mongoose = require('mongoose');

const matchSchema = new mongoose.Schema({
  peer1: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  peer2: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Match = mongoose.model('Match', matchSchema);

module.exports = Match;
