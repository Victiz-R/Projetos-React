// routerReservations.js ou similar
import express from 'express';
import db from './db.js';

const routerReservations = express.Router();

// Rota para listar reservas
routerReservations.get('/reservas', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM reserva'); // Ajuste o nome da tabela se for outro
    res.json(rows);
  } catch (error) {
    console.error('Erro ao buscar reservas', error);
    res.status(500).json({ erro: 'Erro ao buscar reservas' });
  }
});

export default routerReservations;
