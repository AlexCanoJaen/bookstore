const Book = require('../models/User');
const jwt = require('jsonwebtoken');

// Registrar nuevo usuario
exports.register = async (req, res) => {
    try {
        const { username, password } = req.body;
        
        // Verificar si el usuario ya existe
        let user = await User.findOne({ username });
        if (user) return res.status(400).json({ message: 'El usuario ya existe' });
        
        // Crear nuevo usuario
        user = new User({ username, password });
        await user.save();
        
        // Crear token JWT
        const token = jwt.sign(
            { userId: user.id },
            process.env.JWT_SECRET || 'secretkey',
            { expiresIn: '5h' }
        );
        
        res.json({ token });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Iniciar sesión
exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;
        
        // Verificar usuario
        const user = await User.findOne({ username });
        if (!user) return res.status(400).json({ message: 'Credenciales inválidas' });
        
        // Verificar contraseña
        const isMatch = await user.comparePassword(password);
        if (!isMatch) return res.status(400).json({ message: 'Credenciales inválidas' });
        
        // Crear token JWT
        const token = jwt.sign(
            { userId: user.id },
            process.env.JWT_SECRET || 'secretkey',
            { expiresIn: '5h' }
        );
        
        res.json({ token });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};