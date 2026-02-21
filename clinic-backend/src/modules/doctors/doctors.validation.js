const joi = require('joi');

const createDoctorSchema = joi.object({
    name: joi.string().required(),
    email: joi.string().email().required(),
    specialization: joi.string().required(),
    phone: joi.string().required(),
});

const updateDoctorSchema = joi.object({
    name: joi.string(),
    email: joi.string().email(),
    specialization: joi.string(),
    phone: joi.string(),
});

 


module.exports = { createDoctorSchema, updateDoctorSchema };