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

// Rota GET para buscar mesas ocupadas por data
routerReservations.get('/reservations/occupied/:data', async (req, res) => {
    const { data } = req.params;
    
    try {
        const [rows] = await db.query('SELECT mesa FROM reserva WHERE data = ?', [data]);
        const mesasOcupadas = rows.map(row => row.mesa);
        res.json({ mesasOcupadas });
    } catch (error) {
        console.error('Erro ao buscar mesas ocupadas', error);
        res.status(500).json({ erro: 'Erro ao buscar mesas ocupadas' });
    }
});

// Rota GET para buscar reservas (protegida por autenticação)
routerReservations.get('/reservations', authMiddleware, async (req, res) => {
    try {
        const [rows] = await db.query('SELECT idreserva, nome as nomeReserva, data, hora, pessoa, mesa FROM reserva');
        res.json(rows);
    } catch (error) {
        console.error('Erro ao buscar reservas', error);
        res.status(500).json({ erro: 'Erro ao buscar reservas' });
    }
});
// Rota para deletar reservas pelo ID
    routerReservations.delete('/reserva/:idreserva', authMiddleware, async (req, res) =>{
        const { idreserva } = req.params;

        try{
            const [result] = await db.query("DELETE FROM reserva WHERE idreserva=?", [idreserva]);

            if(result.affectedRows === 0){
                return res.status(404).json({ error: "Reserva não encontrada!"});
            }

            res.json({message: "Reserva deletada com sucesso"});
        } catch (error){
            console.error("Erro ao deletar reserva", error);
            res.status(500).json({ error: "Erro ao deletar reserva"});
        }
    });
//Rota para enviar Notificação para o WhatsApp
    routerReservations.get('/reserva/:idreserva/enviarWhatsapp', async (req, res) =>{
        const { idreserva } = req.params;

        try{
            const [rows] = await db.query("SELECT * FROM reserva WHERE idreserva=?", [idreserva]);
                if (rows.length === 0 ){
                    return res.status(404).json({ message: "Reserva não encontrado"});
                }
                const reserva = rows[0];
                const mensagem = `Olá senhor(a) ${reserva.nome}, sua reserva foi confirmada para o dia ${reserva.data} às ${reserva.hora} para ${reserva.pessoa} pessoas na mesa ${reserva.mesa}. Aguardamos sua presença!`

                // Como não temos telefone na tabela de reservas, vamos usar um número padrão ou abrir o WhatsApp Web
                const url = `https://wa.me/5511999999999?text=${encodeURIComponent(mensagem)}`;

                res.json({ url });
        }catch (err){
            console.error(err);
            res.status(500).json({ mensagem: "Erro ao gerar link do WhatsApp"});
        }
    });
export default routerReservations;