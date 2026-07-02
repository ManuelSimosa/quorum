const Vote = require('../models/voteSchema');
const Point = require('../models/pointSchema');
const Person = require('../models/personSchema');

exports.vote = async (req, res) => {
  try {
    const person = await Person.findById(req.body.personId);
  
    if (!person.isVoter) return res.status(409).json({ mensaje: 'Esta persona no es votante' });

    const existingVote = await Vote.findOne({
      pointId: req.params.id,
      userId: req.body.personId
    });


    if (existingVote) {
      return res.status(400).json({ message: 'Ya ha votado en este punto' });
    }

    const vote = await Vote.create({
      pointId: req.params.id,
      userId: req.body.personId,
      value: req.body.value
    });

    await Point.findByIdAndUpdate(req.params.id, { $push: { votes: vote._id } });
    res.status(201).json(vote);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.resultsByPoint = async (req, res) => {
  try {
    const votes = await Vote.find({ pointId: req.params.id });
    const resultados = votes.reduce((acc, v) => {
      acc[v.value] = (acc[v.value] || 0) + 1;
      return acc;
    }, {});
    res.json(resultados);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
