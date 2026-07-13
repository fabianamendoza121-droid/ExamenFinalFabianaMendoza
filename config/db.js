const mysql = require('mysql2/promise');

// Ajustá estos datos según tu instalación de MySQL local (XAMPP: root, sin contraseña, por defecto)
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'videoclub',
    waitForConnections: true,
    connectionLimit: 10,
});

module.exports = pool;
