const express = require('express');
const cors = require('cors');

const medicamentoRoutes = require('./routes/medicamentoRoutes');
const usuarioRoutes = require('./routes/usuarioRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/medicamentos', medicamentoRoutes);
app.use('/api/usuarios', usuarioRoutes);

app.use(errorHandler);

module.exports = app;