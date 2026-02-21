const Userservice = require('./users.service');

async function createUser(req, res, next) {
    try {
        const user = await Userservice.createUser(req.body);
        res.status(201).json(user);
    } catch (error) {
        next(error);
    }
}

async function getUsers(req, res, next) {
    try {
        const users = await Userservice.getUsers();
        res.json(users);
    } catch (error) {
        next(error);
    }
}

async function getUserById(req, res, next) {
    try {
        const user = await Userservice.getUserById(req.params.id);
        res.json(user);
    } catch (error) {
        next(error);
    }
}

async function updateUser(req, res, next) {
    try {
        const user = await Userservice.updateUser(req.params.id, req.body);
        res.json(user);
    } catch (error) {
        next(error);
    }
}

async function deleteUser(req, res, next) {
    try {
        await Userservice.deleteUser(req.params.id);
        res.status(204).end();
    } catch (error) {
        next(error);
    }
}

module.exports = { createUser, getUsers, getUserById, updateUser, deleteUser };