const House = require('../models/houseSchema');
const { createHouseSchema } = require('../validations/houseValidations');


exports.createHouse = async (req, res) => {
  try {
    const { error, value } = createHouseSchema.validate(req.body, { abortEarly: false });
    if (error) {
      const errores = error.details.map(e => e.message);
      return res.status(400).json({ mensaje: 'Validación fallida', errores });
    }

    const { numberHouse, description } = value;

    const existe = await House.findOne({ numberHouse });
    if (existe) return res.status(409).json({ mensaje: 'Casa ya registrada' });

    const house = new House({ numberHouse, description });
    await house.save();

    res.status(201).json(house);
  } catch (err) {
    console.error('Error en createHouse:', err);
    res.status(500).json({ mensaje: 'Error al crear la casa' });
  }
};


exports.getHouses = async (req, res) => {
  try {
    const houses = await House.find()
    res.json(houses);
  } catch (err) {
    console.error('Error en getHouses:', err);
    res.status(500).json({ mensaje: 'Error al listar casas' });
  }
};


exports.getHouseByNumber = async (req, res) => {
  try {
    const house = await House.findOne({ numberHouse: req.params.id })
      .populate('persons')
      .populate('voter');

    if (!house) {
      return res.status(404).json({ mensaje: `Casa número ${numberHouse} no encontrada` });
    }

    res.json(house);
  } catch (err) {
    console.error('Error en getHouseByNumber:', err);
    res.status(500).json({ mensaje: 'Error al obtener la casa' });
  }
};

exports.deleteHouse = async (req, res) => {
  try {
    const house = await House.findOneAndDelete({numberHouse: req.params.id});
    if (!house) return res.status(404).json({ mensaje: 'Casa no encontrada' });

    res.json({ mensaje: 'Casa eliminada' });
  } catch (err) {
    console.error('Error en eliminarCasa:', err);
    res.status(500).json({ mensaje: 'Error al eliminar la casa' });
  }
};
