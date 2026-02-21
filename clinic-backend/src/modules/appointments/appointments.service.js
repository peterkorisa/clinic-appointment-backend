const appointments = require('./appointments.model');
const { createAppointmentSchema, updateAppointmentSchema } = require('./appointments.validation');


async function createAppointment(data) {
    const appointment = new appointments(data);
    await appointment.save();
    return appointment;
}

async function getAppointments(filter = {}) {
    
    return await appointments.find(filter).populate('doctor patient', 'name email');
}

async function getAppointmentById(id) {
    return await appointments.findById(id).populate('doctor patient', 'name email');
}

async function updateAppointment(id, data) {

        await updateAppointmentSchema.validateAsync(data);
        const appointment = await appointments.findById(id);
        if (!appointment) {
            throw new Error('Appointment not found');
        }
        Object.assign(appointment, data);
        return await appointment.save();
}

async function deleteAppointment(id) {
    await appointments.findByIdAndDelete(id);
}

module.exports = {
    createAppointment,
    getAppointments,
    getAppointmentById,
    updateAppointment,
    deleteAppointment,
};