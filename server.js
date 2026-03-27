// =============================================
// server.js
// Punto de entrada principal de la API REST
// Proyecto: GA7-220501096-AA5-EV01
// Tecnologías: Node.js + Express + MongoDB
// Descripción: Servicio web de registro e inicio de sesión
// =============================================

// --- Cargar variables de entorno desde el archivo .env ---
require('dotenv').config();

// --- Importar dependencias principales ---
const express = require('express');     // Framework web para Node.js
const conectarDB = require('./config/db'); // Función de conexión a MongoDB

// --- Importar rutas ---
const authRoutes = require('./routes/auth'); // Rutas de autenticación

// =============================================
// INICIALIZACIÓN
// =============================================

// Conectar con la base de datos MongoDB
conectarDB();

// Crear la instancia de la aplicación Express
const app = express();

// =============================================
// MIDDLEWARES GLOBALES
// Funciones que se ejecutan antes de llegar a las rutas
// =============================================

// Middleware para parsear cuerpos de petición en formato JSON
// Permite leer req.body cuando el cliente envía datos JSON
app.use(express.json());

// Middleware para parsear datos de formularios HTML (URL encoded)
app.use(express.urlencoded({ extended: false }));

// =============================================
// RUTAS DE LA API
// Prefijo /api/auth para todas las rutas de autenticación
// =============================================
app.use('/api/auth', authRoutes);

// =============================================
// RUTA DE BIENVENIDA (para verificar que el servidor funciona)
// =============================================
app.get('/', (req, res) => {
    res.json({
        mensaje: '🚀 API REST de Autenticación - SENA',
        version: '1.0.0',
        rutas_disponibles: {
            registro: 'POST /api/auth/registro',
            login: 'POST /api/auth/login'
        }
    });
});

// =============================================
// MIDDLEWARE DE MANEJO DE RUTAS NO ENCONTRADAS (404)
// Se ejecuta si ninguna ruta coincide con la petición
// =============================================
app.use((req, res) => {
    res.status(404).json({
        exito: false,
        mensaje: `❌ Ruta no encontrada: ${req.method} ${req.originalUrl}`
    });
});

// =============================================
// INICIAR EL SERVIDOR
// Lee el puerto desde .env, o usa 3000 por defecto
// =============================================
const PUERTO = process.env.PORT || 3000;

app.listen(PUERTO, () => {
    console.log(`\n🚀 Servidor corriendo en el puerto ${PUERTO}`);
    console.log(`📡 URL local: http://localhost:${PUERTO}`);
    console.log(`\n📋 Endpoints disponibles:`);
    console.log(`   POST http://localhost:${PUERTO}/api/auth/registro`);
    console.log(`   POST http://localhost:${PUERTO}/api/auth/login\n`);
});
