require('dotenv').config(); 
const express = require('express');
const app = express();

// 1. IMPORTACIONES
const usuariosRoutes = require('./routes/usuarios');
const { logger, authMiddleware } = require('./middleware/logger');

// 2. MIDDLEWARES
app.use(express.json());
app.use(logger);

// 3. RETO 3, 4 y 9: Autenticación usando variables de entorno
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    
    // NOTA: Aquí usamos process.env para ocultar los datos reales
    const USER_DB = process.env.USER_DB || "angie@correo.com";
    const PASS_DB = process.env.PASS_DB || "123456";

    if (email === USER_DB && password === PASS_DB) {
        res.status(200).json({
            mensaje: "Acceso permitido",
            // El token también viene del .env
            token: process.env.TOKEN_SECRETO || "token-secreto-angie-2026"
        });
    } else {
        res.status(401).json({
            mensaje: "Acceso denegado",
            error: "Correo o contraseña incorrectos"
        });
    }
});

// 4. RETO 5 y 6: Ruta protegida
app.get('/perfil', authMiddleware, (req, res) => {
    res.json({ 
        mensaje: "Bienvenida a tu perfil privado, Angie.",
        usuario: "Angie Gomez",
        rol: "Admin"
    });
});

// 5. OTRAS RUTAS
app.use('/usuarios', usuariosRoutes);

// 6. INICIO DEL SERVIDOR (Reto 9: Puerto dinámico)


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});