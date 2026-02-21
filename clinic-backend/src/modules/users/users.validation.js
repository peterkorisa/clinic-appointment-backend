const joi = require('joi');

const createUserSchema = joi.object({
    username: joi.string().required(),
    password: joi.string().required(),
    role: joi.string().valid('admin', 'doctor', 'nurse').default('doctor'),
});

const updateUserSchema = joi.object({
    username: joi.string(),
    password: joi.string(),
    role: joi.string().valid('admin', 'doctor', 'nurse'),
}).min(1);

module.exports = { createUserSchema, updateUserSchema };