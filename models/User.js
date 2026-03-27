// =============================================
// models/User.js
// Modelo de usuario para MongoDB con Mongoose
// Define la estructura (esquema) de los documentos
// que se guardarán en la colección "usuarios"
// =============================================

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

/**
 * Esquema de usuario:
 * - nombre: Nombre completo del usuario
 * - email: Correo electrónico (único, se usa como identificador)
 * - password: Contraseña cifrada con bcrypt
 * - fechaRegistro: Se asigna automáticamente al crear el usuario
 */
const usuarioSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: [true, 'El nombre es obligatorio'], // Campo requerido con mensaje de error
        trim: true // Elimina espacios al inicio y al final
    },
    email: {
        type: String,
        required: [true, 'El email es obligatorio'],
        unique: true, // No puede haber dos usuarios con el mismo email
        trim: true,
        lowercase: true, // Guarda el email siempre en minúsculas
        match: [
            /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
            'Por favor ingresa un email válido'
        ]
    },
    password: {
        type: String,
        required: [true, 'La contraseña es obligatoria'],
        minlength: [6, 'La contraseña debe tener al menos 6 caracteres']
    },
    fechaRegistro: {
        type: Date,
        default: Date.now // Se asigna automáticamente la fecha y hora actual
    }
});

// =============================================
// MIDDLEWARE PRE-SAVE: Cifrar la contraseña
// Se ejecuta automáticamente ANTES de guardar
// un documento nuevo o modificado en MongoDB
// =============================================
usuarioSchema.pre('save', async function (next) {
    // Solo cifrar si la contraseña fue modificada (evitar re-cifrado innecesario)
    if (!this.isModified('password')) {
        return next();
    }

    // Generar un "salt" con factor de costo 10 (más alto = más seguro pero más lento)
    const salt = await bcrypt.genSalt(10);

    // Cifrar la contraseña con el salt generado
    this.password = await bcrypt.hash(this.password, salt);

    next(); // Continuar con el proceso de guardado
});

/**
 * Método de instancia: compararPassword
 * Permite comparar una contraseña en texto plano con la contraseña cifrada
 * almacenada en la base de datos.
 * @param {string} passwordIngresada - Contraseña que el usuario ingresó al hacer login
 * @returns {boolean} true si coinciden, false si no
 */
usuarioSchema.methods.compararPassword = async function (passwordIngresada) {
    return await bcrypt.compare(passwordIngresada, this.password);
};

// Crear el modelo "Usuario" a partir del esquema
const Usuario = mongoose.model('Usuario', usuarioSchema);

// Exportar el modelo para usarlo en controllers
module.exports = Usuario;
