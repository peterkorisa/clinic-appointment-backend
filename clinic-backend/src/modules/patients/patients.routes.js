const express = require("express");
const router = express.Router();

const patientsController = require("./patients.controller");

const { verifyToken } = require("../../middlewares/auth.middleware");
const { checkRole } = require("../../middlewares/role.middleware");

// Routes
router.post(
  "/",
  verifyToken,
  checkRole(["admin"]),
  patientsController.createPatient
);

router.get(
  "/",
  verifyToken,
  checkRole(["admin", "doctor"]),
  patientsController.getPatients
);

router.get(
  "/:id",
  verifyToken,
  checkRole(["admin", "doctor"]),
  patientsController.getPatientById
);

router.put(
  "/:id",
  verifyToken,
  checkRole(["admin"]),
  patientsController.updatePatient
);

router.delete(
  "/:id",
  verifyToken,
  checkRole(["admin"]),
  patientsController.deletePatient
);

module.exports = router;