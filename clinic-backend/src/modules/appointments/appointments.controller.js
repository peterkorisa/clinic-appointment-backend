const appointmentsService = require('./appointments.service');
const createError = require('http-errors');
const { createAppointmentSchema } = require('./appointments.validation');


async function createAppointmentController(req, res) {
    try {
        const { error } = createAppointmentSchema.validate(req.body);
        if (error) {
            return res.status(400).json({ message: error.details[0].message });
        }
        const appointment = await appointmentsService.createAppointment(req.body);
        res.status(201).json({ message: 'Appointment created successfully', appointment });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

async function getAppointmentsController(req, res) {
    try {
        const appointments = await appointmentsService.getAppointments();
        res.json(appointments);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

async function getAppointmentByIdController(req, res) {
    try {
        const appointment = await appointmentsService.getAppointmentById(req.params.id);
        if (!appointment) {
            throw createError(404, 'Appointment not found');
        }
        res.json(appointment);
    } catch (err) {
        res.status(err.status || 500).json({ message: err.message });
    }
}

async function updateAppointmentController(req, res) {
    try {
        const appointment = await appointmentsService.updateAppointment(req.params.id, req.body);
        res.json({ message: 'Appointment updated successfully', appointment });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

async function deleteAppointmentController(req, res) {
    try {
        await appointmentsService.deleteAppointment(req.params.id);
        res.json({ message: 'Appointment deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

module.exports = {
    createAppointmentController,
    getAppointmentsController,
    getAppointmentByIdController,
    updateAppointmentController,
    deleteAppointmentController,
};