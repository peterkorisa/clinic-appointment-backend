const express = require("express");
const router = express.Router();
const { createAppointmentController, getAppointmentsController, getAppointmentByIdController, updateAppointmentController, deleteAppointmentController } = require("./appointments.controller");

const verifyToken = require("../../middlewares/auth.middleware").verifyToken;
const checkRole = require("../../middlewares/role.middleware").checkRole;
// Routes

router.post("/", verifyToken, checkRole(["admin", "doctor", "patient"]), createAppointmentController);
router.get("/", verifyToken, checkRole(["admin", "doctor", "patient"]), getAppointmentsController);
router.get("/:id", verifyToken, checkRole(["admin", "doctor", "patient"]), getAppointmentByIdController);
router.put("/:id", verifyToken, checkRole(["admin", "doctor"]), updateAppointmentController);
router.delete("/:id", verifyToken, checkRole(["admin"]), deleteAppointmentController);




module.exports = router;
