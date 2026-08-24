import express from 'express';
import cors from 'cors';

import livroRoutes from './routes/livroRoutes.js';
import clienteRoutes from './routes/clienteRoutes.js';
import pedidoRoutes from './routes/pedidoRoutes.js'

const app = express();

app.use(cors());
app.use(express.json());

app.use('/livros', livroRoutes);
app.use('/clientes', clienteRoutes);
app.use('/pedidos', pedidoRoutes);

app.listen(3000, () => {
  console.log('API (CRUD) ativa na porta 3000.');
});