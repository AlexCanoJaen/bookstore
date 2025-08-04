const jwt = require('jsonwebtoken');
const User = require('../models/User');

module.exports = async (req, res, next) => {
    // 1. Obtener token del header
    const token = req.header('x-auth-token');
    
    // 2. Verificar si no hay token
    if (!token) {
        return res.status(401).json({ message: 'Acceso denegado. Token no proporcionado' });
    }
    
    try {
        // 3. Verificar token
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secretkey');
        
        // 4. Obtener usuario y adjuntar a la solicitud
        req.user = await User.findById(decoded.userId).select('-password');
        next();
        
    } catch (err) {
        res.status(401).json({ message: 'Token inválido' });
    }
};

