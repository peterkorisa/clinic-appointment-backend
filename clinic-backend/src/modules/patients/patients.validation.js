const joi = require('joi');

const createPatientSchema = joi.object({
    name: joi.string().required(),
    email: joi.string().email().required(),
    phone: joi.string().required(),
    age: joi.number().integer().min(0).required(),
});

const updatePatientSchema = joi.object({
    name: joi.string(),
    email: joi.string().email(),
    phone: joi.string(),
    age: joi.number().integer().min(0),
}).min(1); 

module.exports = {updatePatientSchema , createPatientSchema };