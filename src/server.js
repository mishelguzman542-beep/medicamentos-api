const app = require('./app');
const { conectarDB, sequelize } = require('./config/database');
require('dotenv').config();

// Importar el modelo
require('./models/medicamentoModel');
require('./models/usuarioModel');

const PORT = process.env.PORT || 3000;

const iniciarServidor = async () => {
    try {
        await conectarDB();

        // Crear las tablas si no existen
        await sequelize.sync();

        console.log('✅ Base de datos sincronizada.');

        app.listen(PORT, () => {
            console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error('❌ Error al iniciar el servidor:', error);
    }
};

iniciarServidor();