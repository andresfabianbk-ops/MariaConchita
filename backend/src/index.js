// Servidor principal del sistema Mariaconchita
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./config/db');
const pedidoRoutes = require('./routes/pedidoRoutes');
const pagoRoutes = require('./routes/pagoRoutes');
const cajaRoutes = require('./routes/cajaRoutes');
const insumoRoutes = require('./routes/insumoRoutes');
const reporteRoutes = require('./routes/reporteRoutes');
const empleadoRoutes = require('./routes/empleadoRoutes');
const turnoRoutes = require('./routes/turnoRoutes');
const menuRoutes = require('./routes/menuRoutes');
const categoriaRoutes = require('./routes/categoriaRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');

const app = express();
const PUERTO = process.env.PORT || 3000; // configurable desde .env; 3000 por defecto

app.use(cors());
app.use(express.json());

// Endpoint de salud: lo consulta un monitor externo para mantener despierto
// el servicio y la base de datos (responde 500 si la BD no contesta)
app.get('/salud', async (req, res) => {
  try {
    await db.query('SELECT 1');
    res.json({ estado: 'ok' });
  } catch (error) {
    res.status(500).json({ estado: 'error' });
  }
});

app.use('/api/pedidos', pedidoRoutes);
app.use('/api/pagos', pagoRoutes);
app.use('/api/caja', cajaRoutes);
app.use('/api/insumos', insumoRoutes);
app.use('/api/reportes', reporteRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/empleados', empleadoRoutes);
app.use('/api/turnos', turnoRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/categorias', categoriaRoutes);
// Sirve el frontend desde la misma dirección y puerto que la API (misma origen, sin IP fija)
app.use(express.static(path.join(__dirname, '../../frontend')));

app.listen(PUERTO, '0.0.0.0', () => {
  console.log(`Servidor Mariaconchita corriendo en puerto ${PUERTO}`);
});