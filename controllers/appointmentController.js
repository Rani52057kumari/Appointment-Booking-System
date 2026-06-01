const Appointment = require('../models/Appointment');

// 1. CREATE: Book an Appointment
exports.bookAppointment = async (req, res) => {
    try {
        const { doctorName, appointmentDate, slotTime } = req.body;
        
        // Naya appointment object banayein
        const newAppointment = new Appointment({
            userId: req.user.id, // Auth middleware se user id milegi
            doctorName,
            appointmentDate,
            slotTime
        });

        // Database me save karein
        const savedAppointment = await newAppointment.save();
        
        // Ekdam saaf JSON response bhejein
        return res.status(201).json({ 
            message: "Appointment booked successfully", 
            appointment: savedAppointment 
        });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
};

// 2. READ: Get User Appointments
exports.getMyAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find({ userId: req.user.id });
        return res.status(200).json(appointments);
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
};

// 3. UPDATE: Reschedule Appointment
exports.updateAppointment = async (req, res) => {
    try {
        const { doctorName, appointmentDate, slotTime, status } = req.body;
        let appointment = await Appointment.findById(req.params.id);
        
        if (!appointment) return res.status(404).json({ message: "Appointment not found" });
        if (appointment.userId.toString() !== req.user.id) return res.status(401).json({ message: "Not authorized" });

        if (doctorName) appointment.doctorName = doctorName;
        if (appointmentDate) appointment.appointmentDate = appointmentDate;
        if (slotTime) appointment.slotTime = slotTime;
        if (status) appointment.status = status;

        const updatedAppointment = await appointment.save();
        return res.status(200).json({ message: "Appointment updated successfully", appointment: updatedAppointment });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
};

// 4. DELETE: Cancel Appointment
exports.deleteAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findById(req.params.id);
        if (!appointment) return res.status(404).json({ message: "Appointment not found" });
        if (appointment.userId.toString() !== req.user.id) return res.status(401).json({ message: "Not authorized" });

        await Appointment.findByIdAndDelete(req.params.id);
        return res.status(200).json({ message: "Appointment cancelled and deleted successfully" });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
};