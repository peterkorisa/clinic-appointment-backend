const express = require("express");
const cors = require("cors");
const authRoutes = require("./modules/auth/auth.routes");
const doctorsRoutes = require("./modules/doctors/doctors.routes");
const patientsRoutes = require("./modules/patients/patients.routes");
const UserRoutes = require("./modules/users/users.routes");
const appointmentsRoutes = require("./modules/appointments/appointments.routes");
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/doctors", doctorsRoutes);
app.use("/api/patients", patientsRoutes);
app.use("/api/users", UserRoutes);
app.use("/api/appointments", appointmentsRoutes);


app.get("/", (req, res) => {
  res.send("API is running");
});

module.exports = app;