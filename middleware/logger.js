const logger = (req, res, next) => {
    console.log(`Petición: ${req.method} ${req.url}`);
    next();
};

const authMiddleware = (req, res, next) => {
    const token = req.headers['authorization'];

    // Ahora comparamos con la variable de entorno
    if (token === process.env.TOKEN_SECRETO) {
        next();
    } else {
        res.status(403).json({ 
            error: "No autorizado", 
            mensaje: "Se requiere un token válido." 
        });
    }
};

// Exportamos AMBOS middlewares
module.exports = { logger, authMiddleware };