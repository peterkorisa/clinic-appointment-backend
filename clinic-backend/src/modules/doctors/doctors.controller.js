const { createDoctor, getDoctors, getDoctorById, updateDoctor, deleteDoctor } = require('./doctors.service');
const { createDoctorSchema, updateDoctorSchema } = require('./doctors.validation');

async function createDoctorHandler(req, res, next) {
    try {
        const doctor = await createDoctor(req.body);
        res.status(201).json(doctor);
    } catch (error) {
        next(error);
    }
}

async function getDoctorsHandler(req, res, next) {
    try {
        const doctors = await getDoctors();
        res.json(doctors);
    } catch (error) {
        next(error);
    }
}

async function getDoctorByIdHandler(req, res, next) {
    try {
        const doctor = await getDoctorById(req.params.id);
        res.json(doctor);
    } catch (error) {
        next(error);
    }
}

async function updateDoctorHandler(req, res, next) {
    try {
        const doctor = await updateDoctor(req.params.id, req.body);
        res.json(doctor);
    } catch (error) {
        next(error);
    }
}

async function deleteDoctorHandler(req, res, next) {
    try {
        await deleteDoctor(req.params.id);
        res.status(204).send();
    } catch (error) {
        next(error);
    }
}

module.exports = { createDoctorHandler, getDoctorsHandler, getDoctorByIdHandler, updateDoctorHandler, deleteDoctorHandler };