const express = require('express');
const path = require('path');
const authRoutes = require('./routes/authRoutes');
const productoRoutes = require('./routes/productoRoutes');

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

app.get('/api/health', (req, res) => {
  res.status(200).json({ ok: true, mensaje: 'API de tienda de productos activa' });
});

app.use('/api/auth', authRoutes);
app.use('/api/productos', productoRoutes);

module.exports = app;