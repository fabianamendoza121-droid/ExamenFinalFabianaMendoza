const express = require('express');
const path = require('path');
const pool = require('./config/db');
const sociosRouter = require('./routes/socios');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/socios', sociosRouter);

// Chequeo rápido de conexión a la base al arrancar
async function checarConexion() {
    try {
        await pool.query('SELECT 1');
        console.log('✅ Conexión a MySQL (base "videoclub") establecida correctamente.');
    } catch (err) {
        console.error('❌ No se pudo conectar a MySQL. Revisá config/db.js y que MySQL esté corriendo.');
        console.error(err.message);
    }
}

app.listen(PORT, async () => {
    console.log(`🎬 Servidor corriendo en http://localhost:${PORT}`);
    await checarConexion();
});
