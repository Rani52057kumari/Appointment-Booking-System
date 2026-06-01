const mongoose = require('mongoose');

const AppointmentSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    doctorName: { type: String, required: true },
    appointmentDate: { type: String, required: true },
    slotTime: { type: String, required: true },
    status: { type: String, default: 'Pending', enum: ['Pending', 'Confirmed', 'Cancelled'] }
});

module.exports = mongoose.model('Appointment', AppointmentSchema);