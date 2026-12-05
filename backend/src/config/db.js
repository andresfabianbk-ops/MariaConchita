// Configuración de conexión a la base de datos MySQL
const mysql = require('mysql2');

// Crea el pool de conexiones (reutiliza conexiones en vez de abrir una nueva cada vez).
// Las credenciales se leen del archivo backend/.env (ignorado por Git), nunca del código.
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'mariaconchita_db',
  ssl: process.env.DB_SSL === 'true'
    ? { minVersion: 'TLSv1.2', rejectUnauthorized: true }
    : undefined,
  connectTimeout: 20000,
  waitForConnections: true,
  connectionLimit: 10,
  timezone: '-05:00'
});

// Cada conexión nueva trabaja en hora de Colombia (UTC-5)
pool.on('connection', (conexion) => {
  conexion.query("SET time_zone = '-05:00'", (error) => {
    if (error) console.error('No se pudo fijar la zona horaria:', error.message);
  });
});

// Exporta la versión con promesas, para poder usar async/await
module.exports = pool.promise();