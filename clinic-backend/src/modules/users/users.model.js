const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ['admin', 'doctor', 'nurse'],
        default: 'doctor',
    },
}, { timestamps: true });

module.exports = mongoose.models.User || mongoose.model('User', userSchema);