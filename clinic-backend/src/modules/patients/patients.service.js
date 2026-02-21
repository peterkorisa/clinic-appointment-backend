const Patient = require('./patients.model');
const { createPatientSchema, updatePatientSchema } = require('./patients.validation');
const createError = require('http-errors');

async function createPatient(data) {
    try {
        await createPatientSchema.validateAsync(data);
        const patient = new Patient(data);
        return await patient.save();
    } catch (error) {
        throw createError(400, error.message);
    }
}

async function getPatients() {
    return await Patient.find();
}

async function getPatientById(id) {
    const patient = await Patient.findById(id);
    if (!patient) {
        throw createError(404, 'Patient not found');
    }
    return patient;
}

async function updatePatient(id, data) {
    const patient = await Patient.findById(id);
    if (!patient) {
        throw createError(404, 'Patient not found');
    }
    try {
        await updatePatientSchema.validateAsync(data);
        Object.assign(patient, data);
        return await patient.save();
    } catch (error) {
        throw createError(400, error.message);
    }
}

async function deletePatient(id) {
    const patient = await Patient.findById(id);
    if (!patient) {
        throw createError(404, 'Patient not found');
    }
    return await patient.remove();
}

module.exports = { createPatient, getPatients, getPatientById, updatePatient, deletePatient };