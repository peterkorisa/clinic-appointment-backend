const Doctor = require('./doctors.model');
const { createDoctorSchema, updateDoctorSchema } = require('./doctors.validation');
const createError = require('http-errors');

async function createDoctor(data) {
    try {
        await createDoctorSchema.validateAsync(data);
        const doctor = new Doctor(data);
        return await doctor.save();
    } catch (error) {
        throw createError(400, error.message);
    }
}

async function getDoctors() {
    return await Doctor.find();
}

async function getDoctorById(id) {
    const doctor = await Doctor.findById(id);
    if (!doctor) {
        throw createError(404, 'Doctor not found');
    }
    return doctor;
}

async function updateDoctor(id, data) {
    const doctor = await Doctor.findById(id);
    if (!doctor) {
        throw createError(404, 'Doctor not found');
    }
    try {
        await updateDoctorSchema.validateAsync(data);
        Object.assign(doctor, data);
        return await doctor.save();
    } catch (error) {
        throw createError(400, error.message);
    }
}

async function deleteDoctor(id) {
    const doctor = await Doctor.findById(id);
    if (!doctor) {
        throw createError(404, 'Doctor not found');
    }
    return await doctor.remove();
}

module.exports = { createDoctor, getDoctors, getDoctorById, updateDoctor, deleteDoctor };