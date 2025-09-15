import express from 'express';
import db from "../db.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Rota para listar pedidos (usuários) - protegida por autenticação
router.get('/pedidos', authMiddleware, async (req, res) => {
    try {
        const [rows] = await db.query("SELECT idpedidos, nome, localizacao, telefone, pedido FROM pedidos");
        res.json(rows);
    } catch (error) {
        console.error("Erro ao listar pedidos", error);
        res.status(500).json({ error: "Erro ao listar pedidos" });
    }
});

//Rota para deletar pedidos pelo ID
    router.delete('/pedidos/:idpedidos', authMiddleware, async (req, res) =>{
        const { idpedidos } = req.params;

        try{
            const [result] = await db.query("DELETE FROM pedidos WHERE idpedidos=?", [idpedidos]);

            if(result.affectedRows === 0){
                return res.status(404).json({ error: "Pedido não encontrado!"});
            }

            res.json({message: "Pedido deletado com sucesso"});
        } catch (error){
            console.error("Erro ao deletar pedido", error);
            res.status(500).json({ error:"Erro ao deletar pedido"});
        }
    });
//Rota para enviar Notificação para o WhatsApp
    router.get('/pedidos/:idpedidos/enviarWhatsapp', async (req, res) =>{
        const { idpedidos } = req.params;

        try{
            const [rows] = await db.query("SELECT * FROM pedidos WHERE idpedidos=?", [idpedidos]);
                if (rows.length === 0 ){
                    return res.status(404).json({ message: "PEdido não encontrado"});
                }
                const pedido = rows[0];
                const numero = 55+pedido.telefone;
                const mensagem = `Olá senhor(a) ${pedido.nome}, seu pedido ${pedido.pedido}. Foi anotado com sucesso e ira ser feito nas entregas apartir das 11hrs no endereço ${pedido.localizacao} !`

                const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

                res.json({ url });
        }catch (err){
            console.error(err);
            res.status(500).json({ mensagem: "Erro ao gerar link do WhatsApp"});
        }
    });

    export default router;