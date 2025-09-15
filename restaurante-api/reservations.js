import express from 'express';
import db from './db.js';
import { authMiddleware } from './middlewares/authMiddleware.js';

const routerReservations = express.Router();

// Rota POST para criar reservas
routerReservations.post('/reservations', async (req, res) =>{
    const { nomeReserva, dataReserva, timeReserva, guestsReserva, mesa} = req.body;

    try{
        await db.query('INSERT INTO reserva (nome, data, hora, pessoa, mesa) VALUES  (?, ?, ?, ?, ?)', [nomeReserva, dataReserva, timeReserva, guestsReserva, mesa]);

        res.status(201).json({mensagem: 'Reserva feita com sucesso'});
    }catch (error){
        console.error('Erro ao fazer a reserva', error);
        res.status(500).json({ erro: 'Erro ao fazer a reserva'});
    }
});

// Rota GET para buscar reservas (protegida por autenticação)
routerReservations.get('/reservations', authMiddleware, async (req, res) => {
    try {
        const [rows] = await db.query('SELECT nome as nomeReserva, data, hora, pessoa, mesa FROM reserva');
        res.json(rows);
    } catch (error) {
        console.error('Erro ao buscar reservas', error);
        res.status(500).json({ erro: 'Erro ao buscar reservas' });
    }
});

export default routerReservations;