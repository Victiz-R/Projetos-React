import express from 'express';
import db from './db.js';

const routerOrders = express.Router();

routerOrders.post('/orders', async (req, res) =>{
    const {nome, localizacao, telefone, pedido} = req.body;

    try{
        await db.query('INSERT INTO pedidos (nome, localizacao, telefone, pedido) VALUES (?, ?, ?, ?)', [nome, localizacao, telefone, pedido]);

        res.status(201).json({ mensagem: 'Pedido feito com sucesso'});
    }catch (error){
        console.error('Erro ao fazer o pedido', error);
        res.status(500).json({ erro: 'Erro ao fazer o pedido'});
    }
});

export default routerOrders;