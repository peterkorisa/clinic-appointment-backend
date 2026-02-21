const Patient = require('./patients.model');
const patientsService = require('./patients.service');

async function createPatient(req, res, next) {
    try {
        const patient = await patientsService.createPatient(req.body);
        res.status(201).json(patient);
    } catch (error) {
        next(error);
    }
}

async function getPatients(req, res, next) {
    try {
        const patients = await patientsService.getPatients();
        res.json(patients);
    } catch (error) {
        next(error);
    }
}

async function getPatientById(req, res, next) {
    try {
        const patient = await patientsService.getPatientById(req.params.id);
        res.json(patient);
    } catch (error) {
        next(error);
    }
}

async function updatePatient(req, res, next) {
    try {
        const patient = await patientsService.updatePatient(req.params.id, req.body);
        res.json(patient);
    } catch (error) {
        next(error);
    }
}

async function deletePatient(req, res, next) {
    try {
        await patientsService.deletePatient(req.params.id);
        res.status(204).end();
    } catch (error) {
        next(error);
    }
}

module.exports = { createPatient, getPatients, getPatientById, updatePatient, deletePatient };