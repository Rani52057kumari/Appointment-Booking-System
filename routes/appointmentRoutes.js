const express = require('express');
const router = express.Router();
const { bookAppointment, getMyAppointments, updateAppointment, deleteAppointment } = require('../controllers/appointmentController');
const auth = require('../middleware/authMiddleware');

router.post('/', auth, bookAppointment);
router.get('/', auth, getMyAppointments);
router.put('/:id', auth, updateAppointment);
router.delete('/:id', auth, deleteAppointment);

module.exports = router;