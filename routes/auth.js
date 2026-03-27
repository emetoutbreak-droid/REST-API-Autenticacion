// =============================================
// routes/auth.js
// Definición de las rutas de autenticación
// Conecta las URLs con sus controladores correspondientes
// =============================================

const express = require('express');

// Crear un router de Express (mini-aplicación que maneja rutas)
const router = express.Router();

// Importar los controladores de autenticación
const { registrarUsuario, iniciarSesion } = require('../controllers/authController');

// =============================================
// DEFINICIÓN DE RUTAS
// =============================================

/**
 * @route   POST /api/auth/registro
 * @desc    Registrar un nuevo usuario
 * @access  Público (no requiere autenticación)
 * @body    { nombre: string, email: string, password: string }
 */
router.post('/registro', registrarUsuario);

/**
 * @route   POST /api/auth/login
 * @desc    Iniciar sesión de un usuario existente
 * @access  Público (no requiere autenticación)
 * @body    { email: string, password: string }
 */
router.post('/login', iniciarSesion);

// Exportar el router para usarlo en server.js
module.exports = router;
