const express = require('express');
const router = express.Router();

const Usercontroller = require('./users.controller');

const { verifyToken } = require("../../middlewares/auth.middleware");
const { checkRole } = require("../../middlewares/role.middleware");

// Routes
router.post("/", verifyToken, checkRole(["admin"]), Usercontroller.createUser);
router.get("/", verifyToken, checkRole(["admin"]), Usercontroller.getUsers);
router.get("/:id", verifyToken, checkRole(["admin"]), Usercontroller.getUserById);
router.put("/:id", verifyToken, checkRole(["admin"]), Usercontroller.updateUser);
router.delete("/:id", verifyToken, checkRole(["admin"]), Usercontroller.deleteUser);

module.exports = router;