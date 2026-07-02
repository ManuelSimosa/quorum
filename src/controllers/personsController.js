const Person = require('../models/personSchema');
const House = require('../models/houseSchema');
const { personTypes } = require('../types');
const { createPersonSchema } = require('../validations/personValidation');

// Crear persona
exports.createPerson = async (req, res) => {
  try {
    const { error, value } = createPersonSchema.validate(req.body, { abortEarly: false });
    if (error) {
      const errores = error.details.map(d => d.message);
      return res.status(400).json({ mensaje: 'Validación fallida', errores });
    }

    const { name, email, role, numberHouse, isVoter } = value;
    const uid = req.user.uid;

    if (!personTypes.includes(role)) {
      return res.status(400).json({ mensaje: 'Rol inválido' });
    }

    const house = await House.findOne({ numberHouse });
    if (!house) return res.status(404).json({ mensaje: 'Casa no encontrada' });

    const existente = await Person.findOne({ email });
    if (existente) return res.status(409).json({ mensaje: 'Persona ya registrada' });

    if (role === 'owner') {
      const ownerExistente = await Person.findOne({ role, numberHouse });
      if (ownerExistente) return res.status(409).json({ mensaje: 'Dono ya registrado' });
    }

    const person = new Person({
      uid,
      name,
      email,
      role,
      numberHouse,
      isVoter
    });

    await person.save();

    // Agregar la persona a la casa
    house.persons.push(person);
    await house.save();

    res.status(201).json(person);
  } catch (error) {
    console.error('Error al crear persona:', error);
    res.status(500).json({ mensaje: 'Error al registrar persona' });
  }
};

// Obtener perfil autenticado
exports.obtenerPerfil = async (req, res) => {
  try {
    const uid = req.user.uid;
    const persona = await Person.findOne({ uid }).populate('house');

    if (!persona) return res.status(404).json({ mensaje: 'Persona no encontrada' });

    res.json(persona);
  } catch (error) {
    console.error('Error al obtener perfil:', error);
    res.status(500).json({ mensaje: 'Error al obtener perfil' });
  }
};

// Obtener todas las personas
exports.getPersons = async (req, res) => {
  try {
    const personas = await Person.find();
    res.json(personas);
  } catch (error) {
    console.error('Error al listar personas:', error);
    res.status(500).json({ mensaje: 'Error al listar personas' });
  }
};

// Eliminar persona por ID
exports.deletePerson = async (req, res) => {
  try {
    const { email } = req.params;

    const persona = await Person.findOneAndDelete({email});
    if (!persona) return res.status(404).json({ mensaje: 'Persona no encontrada' });

    // Eliminar referencia en la casa (opcional)
    await House.updateOne(
      { _id: persona.house },
      { $pull: { persons: persona._id } }
    );

    res.json({ mensaje: 'Persona eliminada' });
  } catch (error) {
    console.error('Error al eliminar persona:', error);
    res.status(500).json({ mensaje: 'Error al eliminar persona' });
  }
};
