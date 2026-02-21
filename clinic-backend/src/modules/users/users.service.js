const User = require('./users.model');
const { createUserSchema, updateUserSchema } = require('./users.validation');
const createError = require('http-errors');


async function createUser(data) {
    try {
        await createUserSchema.validateAsync(data);
        const user = new User(data);
        return await user.save();
    } catch (error) {
        throw createError(400, error.message);
    }
}

async function getUsers() {
    return await User.find();
}

async function getUserById(id) {
    const user = await User.findById(id);
    if (!user) {
        throw createError(404, 'User not found');
    }
    return user;
}
async function updateUser(id, data) {
        const user = await User.findById(id);
        if (!user) {
            throw createError(404, 'User not found');
        }
        try {
            await updateUserSchema.validateAsync(data);
            Object.assign(user, data);
            return await user.save();
        } catch (error) {
            throw createError(400, error.message);
        }
}

async function deleteUser(id) {
    const User = await User.findById(id);
    if (!User) {
        throw createError(404, 'User not found');
    }
    return await User.remove();
}

module.exports = { createUser, getUsers, getUserById, updateUser, deleteUser };