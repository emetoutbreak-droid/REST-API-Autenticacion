// =============================================
// config/db.js
// Módulo de conexión a la base de datos MongoDB
// Utiliza Mongoose como ODM (Object Document Mapper)
// =============================================

const mongoose = require('mongoose');

/**
 * Función asíncrona que establece la conexión con MongoDB.
 * Lee la URI desde las variables de entorno definidas en .env
 */
const conectarDB = async () => {
    try {
        // Intentar conectar con la URI definida en .env
        const conexion = await mongoose.connect(process.env.MONGO_URI);

        // Si la conexión fue exitosa, mostrar el host en consola
        console.log(`✅ MongoDB conectado: ${conexion.connection.host}`);
    } catch (error) {
        // Si ocurre un error, mostrarlo y terminar el proceso
        console.error(`❌ Error al conectar a MongoDB: ${error.message}`);
        process.exit(1); // Código 1 indica que el proceso terminó con error
    }
};

// Exportar la función para usarla en server.js
module.exports = conectarDB;
