// =============================================
// controllers/authController.js
// Controlador de autenticación
// Contiene la lógica de negocio para:
//   - registrarUsuario: Crear una nueva cuenta
//   - iniciarSesion: Autenticar un usuario existente
// =============================================

const Usuario = require('../models/User');
const jwt = require('jsonwebtoken');

// =============================================
// FUNCIÓN AUXILIAR: Generar Token JWT
// JSON Web Token: permite identificar al usuario
// sin necesidad de consultar la BD en cada petición
// =============================================

/**
 * Genera un token JWT firmado con el ID del usuario.
 * @param {string} id - ID único del usuario en MongoDB
 * @returns {string} Token JWT con expiración de 7 días
 */
const generarToken = (id) => {
    return jwt.sign(
        { id },                          // Payload: datos que incluye el token
        process.env.JWT_SECRET,          // Clave secreta desde .env
        { expiresIn: '7d' }              // El token expira en 7 días
    );
};

// =============================================
// CONTROLADOR: Registrar Usuario
// Método: POST
// Ruta: /api/auth/registro
// Body esperado: { nombre, email, password }
// =============================================

/**
 * Registra un nuevo usuario en la base de datos.
 * Verifica que el email no esté ya registrado,
 * guarda el usuario (la contraseña se cifra automáticamente
 * gracias al middleware pre-save del modelo) y devuelve
 * un token JWT de acceso.
 */
const registrarUsuario = async (req, res) => {
    // Extraer los datos enviados en el cuerpo de la petición
    const { nombre, email, password } = req.body;

    try {
        // --- VALIDACIÓN 1: Verificar que los campos no estén vacíos ---
        if (!nombre || !email || !password) {
            return res.status(400).json({
                exito: false,
                mensaje: 'Por favor complete todos los campos: nombre, email y contraseña'
            });
        }

        // --- VALIDACIÓN 2: Verificar si el email ya está registrado ---
        const usuarioExistente = await Usuario.findOne({ email });

        if (usuarioExistente) {
            // Si ya existe, responder con error 400 (Bad Request)
            return res.status(400).json({
                exito: false,
                mensaje: 'El email ya está registrado. Por favor usa otro email o inicia sesión.'
            });
        }

        // --- CREAR USUARIO: Guardar en MongoDB ---
        // La contraseña se cifra automáticamente gracias al pre-save del modelo
        const nuevoUsuario = await Usuario.create({
            nombre,
            email,
            password
        });

        // --- RESPUESTA EXITOSA: Devolver datos del usuario y token ---
        res.status(201).json({ // 201 = Created (recurso creado exitosamente)
            exito: true,
            mensaje: '✅ Usuario registrado exitosamente',
            datos: {
                id: nuevoUsuario._id,
                nombre: nuevoUsuario.nombre,
                email: nuevoUsuario.email,
                token: generarToken(nuevoUsuario._id) // Token para futuras peticiones
            }
        });

    } catch (error) {
        // Capturar y manejar cualquier error inesperado del servidor
        console.error('Error en registrarUsuario:', error.message);
        res.status(500).json({
            exito: false,
            mensaje: 'Error interno del servidor. Intenta de nuevo más tarde.',
            error: error.message
        });
    }
};

// =============================================
// CONTROLADOR: Iniciar Sesión (Login)
// Método: POST
// Ruta: /api/auth/login
// Body esperado: { email, password }
// =============================================

/**
 * Autentica a un usuario existente.
 * Busca el usuario por email, verifica que la contraseña
 * ingresada coincida con la cifrada en BD, y devuelve
 * un token JWT si la autenticación es correcta.
 */
const iniciarSesion = async (req, res) => {
    // Extraer credenciales del cuerpo de la petición
    const { email, password } = req.body;

    try {
        // --- VALIDACIÓN 1: Verificar que los campos no estén vacíos ---
        if (!email || !password) {
            return res.status(400).json({
                exito: false,
                mensaje: 'Por favor ingresa tu email y contraseña'
            });
        }

        // --- BÚSQUEDA: Verificar si el usuario existe ---
        const usuario = await Usuario.findOne({ email });

        if (!usuario) {
            // Usuario no encontrado → error de autenticación
            return res.status(401).json({ // 401 = Unauthorized
                exito: false,
                mensaje: '❌ Error en la autenticación: email o contraseña incorrectos'
            });
        }

        // --- VERIFICACIÓN DE CONTRASEÑA ---
        // Usa el método del modelo para comparar la contraseña ingresada
        // con la versión cifrada almacenada en MongoDB
        const passwordCorrecta = await usuario.compararPassword(password);

        if (!passwordCorrecta) {
            // Contraseña incorrecta → error de autenticación
            return res.status(401).json({
                exito: false,
                mensaje: '❌ Error en la autenticación: email o contraseña incorrectos'
            });
        }

        // --- AUTENTICACIÓN EXITOSA ---
        res.status(200).json({ // 200 = OK
            exito: true,
            mensaje: '✅ Autenticación satisfactoria',
            datos: {
                id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email,
                token: generarToken(usuario._id) // Token para futuras peticiones autenticadas
            }
        });

    } catch (error) {
        // Capturar y manejar cualquier error inesperado del servidor
        console.error('Error en iniciarSesion:', error.message);
        res.status(500).json({
            exito: false,
            mensaje: 'Error interno del servidor. Intenta de nuevo más tarde.',
            error: error.message
        });
    }
};

// Exportar los controladores para usarlos en las rutas
module.exports = {
    registrarUsuario,
    iniciarSesion
};
