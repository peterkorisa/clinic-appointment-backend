const { register, login } = require('./auth.service');
const {registerSchema , loginSchema} = require('./auth.validation');

async function registerController(req, res) {
    try {
        const { error } = registerSchema.validate(req.body);
        if (error) {
            return res.status(400).json({ message: error.details[0].message });
        }
        const user = await register(req.body);
        res.status(201).json({ message: 'User registered successfully', user });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

async function loginController(req, res) {
    try {
        const { error } = loginSchema.validate(req.body);
        if (error) {
            return res.status(400).json({ message: error.details[0].message });
        }
        const { token, user } = await login(req.body);
        res.json({ message: 'Login successful', token, user });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

module.exports = { registerController, loginController };