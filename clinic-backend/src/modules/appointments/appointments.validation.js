const joi = require('joi');

const createAppointmentSchema = joi.object({
    doctor: joi.string().required(),
    patient: joi.string().required(),
    date: joi.date().required(),
    time: joi.string().required(),
});

const updateAppointmentSchema = joi.object({
    doctor: joi.string(),
    patient: joi.string(),
    date: joi.date(),
    time: joi.string(),
    status: joi.string().valid('scheduled', 'completed', 'cancelled'),
});

module.exports = {
    createAppointmentSchema,
    updateAppointmentSchema,
};