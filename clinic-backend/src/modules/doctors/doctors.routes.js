const express = require('express');
const router = express.Router();
const { createDoctorHandler, getDoctorsHandler, getDoctorByIdHandler, updateDoctorHandler, deleteDoctorHandler } = require('./doctors.controller');
const verifyToken = require("../../middlewares/auth.middleware").verifyToken;
const checkRole = require("../../middlewares/role.middleware").checkRole;

// Routes
router.post("/", verifyToken, checkRole(["admin"]), createDoctorHandler);
router.get("/", verifyToken, checkRole(["admin", "doctor"]), getDoctorsHandler);
router.get("/:id", verifyToken, checkRole(["admin", "doctor"]), getDoctorByIdHandler);
router.put("/:id", verifyToken, checkRole(["admin"]), updateDoctorHandler);
router.delete("/:id", verifyToken, checkRole(["admin"]), deleteDoctorHandler);


module.exports = router;