var jwt = require('jsonwebtoken');

// Verifica se o token JWT é válido
var verificarToken = function(req, res, next) {
    var authHeader = req.headers['authorization'];
    var token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ erro: 'Acesso negado. Token em falta.' });
    }

    try {
        var decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.utilizador = decoded;
        next();
    } catch (err) {
        return res.status(403).json({ erro: 'Token inválido ou expirado.' });
    }
};

// Só permite clientes autenticados
var apenasCliente = function(req, res, next) {
    if (req.utilizador && req.utilizador.tipo === 'cliente') {
        return next();
    }
    return res.status(403).json({ erro: 'Acesso exclusivo para clientes.' });
};

module.exports = { verificarToken, apenasCliente };
