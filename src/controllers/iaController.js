const House = require('../models/houseSchema');
const Person = require('../models/personSchema');
const Vote = require('../models/voteSchema');
const { OpenAI } = require('openai');

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

exports.createReport = async (req, res) => {
  try {
    // const house = await House.findById(req.params.id).populate('persons');
    // const votes = await Vote.find({ personId: { $in: house.persons.map(p => p._id) } });

    // const history = votes.map(v => `Person: ${v.personId}, Vote: ${v.value}`).join('\n');

    // const prompt = `Dado este historial de participación de una familia en votaciones del condominio, analiza su comportamiento:\n${history}`;
    const prompt = `Quien es el mejor cantante de reggaeton de la historia?`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }]
    });

    const result = completion.choices[0].message.content;
    res.json({ summary: result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
