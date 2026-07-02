const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');
const meetingsController = require('../controllers/meetingsController');
const votesController = require('../controllers/votesController');
const iaController = require('../controllers/iaController');
const personsController = require('../controllers/personsController')
const housesController = require('../controllers/housesController')

const router = express.Router();

router.use(authMiddleware);

//Casa/Apartamento
router.post('/houses', housesController.createHouse);
router.get('/houses', housesController.getHouses);
router.get('/houses/:id', housesController.getHouseByNumber);
router.delete('/houses/:id', housesController.deleteHouse);

//Personas
router.post('/persons', personsController.createPerson);
router.get('/persons', personsController.getPersons);
router.delete('/persons/:email', personsController.deletePerson);

// Reuniones y points
router.post('/meetings', meetingsController.createMeeting);
router.get('/meetings', meetingsController.getMeetings);
router.get('/meetings/:id', meetingsController.getMeetingById);
router.post('/meetings/:id/points', meetingsController.addPoint);
router.delete('/meetings/:id', meetingsController.deleteMeeting);

// Votaciones
router.post('/points/:id/vote', votesController.vote);
router.get('/points/:id/results', votesController.resultsByPoint);

// Reportes de IA
router.get('/house/:id/report', iaController.createReport);

module.exports = router;


