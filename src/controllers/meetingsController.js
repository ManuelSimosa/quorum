const Meeting = require('../models/meetingSchema');
const Point = require('../models/pointSchema');

// Crear nueva reunión
exports.createMeeting = async (req, res) => {
  try {
    const meeting = await Meeting.create(req.body);
    res.status(201).json(meeting);
  } catch (error) {
    console.error('Error al crear reunión:', error);
    res.status(400).json({ mensaje: 'Error al crear la reunión', error: error.message });
  }
};

// Obtener todas las reuniones
exports.getMeetings = async (req, res) => {
  try {
    const meetings = await Meeting.find().populate('points');
    res.json(meetings);
  } catch (error) {
    console.error('Error al obtener reuniones:', error);
    res.status(500).json({ mensaje: 'Error al obtener reuniones', error: error.message });
  }
};

// Obtener una reunión por ID
exports.getMeetingById = async (req, res) => {
  try {
    const meeting = await Meeting.findById(req.params.id).populate('points');
    if (!meeting) {
      return res.status(404).json({ mensaje: 'Reunión no encontrada' });
    }
    res.json(meeting);
  } catch (error) {
    console.error('Error al obtener reunión por ID:', error);
    res.status(500).json({ mensaje: 'Error al obtener reunión', error: error.message });
  }
};

// Agregar un punto a una reunión
exports.addPoint = async (req, res) => {
  try {
    const meeting = await Meeting.findById(req.params.id);
    if (!meeting) {
      return res.status(404).json({ mensaje: 'Reunión no encontrada' });
    }

    const point = await Point.create({ ...req.body, meetingId: req.params.id });

    meeting.points.push(point._id);
    await meeting.save();

    res.status(201).json(point);
  } catch (error) {
    console.error('Error al agregar punto:', error);
    res.status(400).json({ mensaje: 'Error al agregar punto', error: error.message });
  }
};

// Eliminar una reunión (y opcionalmente sus puntos)
exports.deleteMeeting = async (req, res) => {
  try {
    const { id } = req.params;

    const meeting = await Meeting.findById(id);
    if (!meeting) {
      return res.status(404).json({ mensaje: 'Reunión no encontrada' });
    }

    // Eliminar puntos asociados si quieres
    await Point.deleteMany({ _id: { $in: meeting.points } });

    await Meeting.findByIdAndDelete(id);

    res.json({ mensaje: 'Reunión eliminada correctamente' });
  } catch (error) {
    console.error('Error al eliminar reunión:', error);
    res.status(500).json({ mensaje: 'Error al eliminar reunión', error: error.message });
  }
};

